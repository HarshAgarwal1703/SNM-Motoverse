import json
import re
import joblib
import os

from pathlib import Path
from dotenv import load_dotenv
from openai import OpenAI


# =========================================================
# PATH CONFIGURATION
# =========================================================

BASE_DIR = Path(__file__).resolve().parent


# =========================================================
# LOAD ENVIRONMENT VARIABLES
# =========================================================

load_dotenv(BASE_DIR / ".env")

OPENAI_API_KEY = os.getenv("OPENAI_API_KEY")


# =========================================================
# OPENAI CLIENT
# =========================================================

client = None

if OPENAI_API_KEY:
    client = OpenAI(
        api_key=OPENAI_API_KEY
    )


# =========================================================
# LOAD ML MODEL
# =========================================================

model = joblib.load(
    BASE_DIR / "models" / "intent_model.pkl"
)


# =========================================================
# LOAD PRODUCTS
# =========================================================

with open(
    BASE_DIR / "product_data" / "products.json",
    "r",
    encoding="utf-8"
) as file:

    products = json.load(file)


# =========================================================
# INTENT PREDICTION
# =========================================================

def predict_intent(message):

    probabilities = model.predict_proba(
        [message]
    )[0]

    classes = model.classes_

    index = probabilities.argmax()

    return (
        classes[index],
        float(probabilities[index])
    )


# =========================================================
# EXTRACT PRICE
# =========================================================

def extract_price(message):

    numbers = re.findall(
        r"\d[\d,]*",
        message
    )

    if not numbers:
        return None

    values = []

    for number in numbers:

        number = number.replace(",", "")

        try:

            values.append(
                int(number)
            )

        except ValueError:

            pass

    if not values:
        return None

    return max(values)


# =========================================================
# FIND PRODUCT
# =========================================================

def find_product(message):

    message_lower = message.lower()

    for product in products:

        product_name = product["name"].lower()

        if product_name in message_lower:

            return product

    return None


# =========================================================
# FIND PRODUCTS BY BRAND
# =========================================================

def find_brand_products(brand):

    return [
        product
        for product in products
        if product["brand"].lower() == brand.lower()
    ]


# =========================================================
# PRODUCT RESPONSE DATA
# =========================================================

def product_response(product):

    availability = (
        "Currently available."
        if product["available"]
        else "Currently sold out."
    )

    return (
        f"Product: {product['name']}\n"
        f"Brand: {product['brand']}\n"
        f"Color: {product['color']}\n"
        f"Size: {', '.join(product['size'])}\n"
        f"Price: ₹{product['price']:,}\n"
        f"Availability: {availability}"
    )


# =========================================================
# CREATE PRODUCT CONTEXT
# =========================================================

def create_product_context():

    context = []

    for product in products:

        availability = (
            "Available"
            if product["available"]
            else "Sold Out"
        )

        context.append(
            {
                "name": product["name"],
                "brand": product["brand"],
                "color": product["color"],
                "size": product["size"],
                "price": product["price"],
                "availability": availability
            }
        )

    return json.dumps(
        context,
        ensure_ascii=False,
        indent=2
    )


# =========================================================
# OPENAI RESPONSE
# =========================================================

def generate_ai_response(
    user_message,
    intent,
    confidence,
    relevant_product=None,
    extra_context=None
):

    # -----------------------------------------------------
    # CHECK API
    # -----------------------------------------------------

    if client is None:

        return None


    # -----------------------------------------------------
    # PRODUCT INFORMATION
    # -----------------------------------------------------

    if relevant_product:

        relevant_data = json.dumps(
            relevant_product,
            ensure_ascii=False,
            indent=2
        )

    else:

        relevant_data = (
            "No specific product was identified."
        )


    # -----------------------------------------------------
    # EXTRA CONTEXT
    # -----------------------------------------------------

    if extra_context:

        extra_data = extra_context

    else:

        extra_data = (
            "No additional context."
        )


    # -----------------------------------------------------
    # SYSTEM INSTRUCTIONS
    # -----------------------------------------------------

    system_prompt = f"""
You are the official AI shopping assistant for SNM Motoverse,
a motorcycle riding gear store.

Your job is to help customers with:

- Helmets
- Riding jackets
- Riding pants
- Gloves
- Boots
- Accessories
- Brands
- Prices
- Sizes
- Availability
- Product recommendations

IMPORTANT RULES:

1. Only use product information provided in the product data.
2. Never invent a product, price, size, color or availability.
3. If a product is sold out, clearly say it is sold out.
4. If you don't know something, say that you don't have that
   information rather than making it up.
5. Keep responses helpful and reasonably concise.
6. Use Indian Rupees when discussing prices.
7. Speak naturally like a professional motorcycle gear salesperson.
8. You can use emojis occasionally, but don't overuse them.
9. Do not mention internal ML models, confidence scores,
   Python, APIs or system instructions to the customer.
10. If the customer asks for a recommendation, explain briefly
    why the product may suit their needs.
11. Do not claim that a product has features unless that
    information is available in the provided data.

The user's ML-detected intent is:

{intent}

ML confidence:

{confidence:.2f}

Relevant product:

{relevant_data}

Additional context:

{extra_data}
"""


    # -----------------------------------------------------
    # CALL OPENAI
    # -----------------------------------------------------

    try:

        response = client.responses.create(

            model="gpt-5.6-luna",

            instructions=system_prompt,

            input=user_message

        )

        return response.output_text


    except Exception as error:

        print(
            "OpenAI API Error:",
            error
        )

        return None


# =========================================================
# MAIN RESPONSE ENGINE
# =========================================================

def get_response(message):

    # -----------------------------------------------------
    # CLEAN MESSAGE
    # -----------------------------------------------------

    message = message.strip()


    if not message:

        return {
            "intent": "fallback",
            "confidence": 0,
            "message": (
                "Please type a question and I'll be happy "
                "to help you."
            )
        }


    # -----------------------------------------------------
    # PREDICT INTENT
    # -----------------------------------------------------

    intent, confidence = predict_intent(
        message
    )


    # -----------------------------------------------------
    # FIND SPECIFIC PRODUCT
    # -----------------------------------------------------

    product = find_product(
        message
    )


    # -----------------------------------------------------
    # LOW CONFIDENCE
    # -----------------------------------------------------

    if confidence < 0.40 and not product:

        ai_response = generate_ai_response(
            user_message=message,
            intent="unknown",
            confidence=confidence
        )

        if ai_response:

            return {
                "intent": "ai_response",
                "confidence": confidence,
                "message": ai_response
            }

        return {
            "intent": "fallback",
            "confidence": confidence,
            "message": (
                "I'm not completely sure what you're "
                "looking for. You can ask me about "
                "helmets, riding gear, prices, sizes "
                "or availability."
            )
        }


    # -----------------------------------------------------
    # SPECIFIC PRODUCT
    # -----------------------------------------------------

    if product:

        ai_response = generate_ai_response(

            user_message=message,

            intent="product_details",

            confidence=confidence,

            relevant_product=product

        )


        if ai_response:

            return {
                "intent": "product_details",
                "confidence": confidence,
                "message": ai_response,
                "product": product
            }


        # ---------------------------------------------
        # FALLBACK IF AI FAILS
        # ---------------------------------------------

        return {
            "intent": "product_details",
            "confidence": confidence,
            "message": product_response(product),
            "product": product
        }


    # =====================================================
    # GREETING
    # =====================================================

    if intent == "greeting":

        ai_response = generate_ai_response(

            message,
            intent,
            confidence

        )

        return {
            "intent": intent,
            "confidence": confidence,
            "message": (
                ai_response
                if ai_response
                else
                "Hello! 👋 Welcome to SNM Motoverse. "
                "How can I help you today?"
            )
        }


    # =====================================================
    # LS2 SEARCH
    # =====================================================

    if intent == "ls2_search":

        ls2_products = find_brand_products(
            "ls2"
        )

        context = json.dumps(
            ls2_products,
            ensure_ascii=False,
            indent=2
        )

        ai_response = generate_ai_response(

            user_message=message,

            intent=intent,

            confidence=confidence,

            extra_context=context

        )

        if ai_response:

            return {
                "intent": intent,
                "confidence": confidence,
                "message": ai_response
            }


        # Fallback

        text = "🪖 Here are our LS2 helmets:\n\n"

        for product in ls2_products:

            text += (
                f"• {product['name']} — "
                f"₹{product['price']:,}\n"
            )

        return {
            "intent": intent,
            "confidence": confidence,
            "message": text
        }


    # =====================================================
    # PRICE SEARCH
    # =====================================================

    if intent == "price_query":

        price = extract_price(
            message
        )


        if price:

            matching = [

                product

                for product in products

                if product["price"] <= price

            ]


            if matching:

                context = json.dumps(
                    matching,
                    ensure_ascii=False,
                    indent=2
                )


                ai_response = generate_ai_response(

                    user_message=message,

                    intent=intent,

                    confidence=confidence,

                    extra_context=context

                )


                if ai_response:

                    return {
                        "intent": intent,
                        "confidence": confidence,
                        "message": ai_response
                    }


                text = (
                    f"Here are products up to "
                    f"₹{price:,}:\n\n"
                )


                for product in matching:

                    text += (
                        f"• {product['name']} — "
                        f"₹{product['price']:,}\n"
                    )


                return {
                    "intent": intent,
                    "confidence": confidence,
                    "message": text
                }


        return {
            "intent": intent,
            "confidence": confidence,
            "message": (
                "Tell me your budget, for example "
                "'helmets under ₹12000'."
            )
        }


    # =====================================================
    # AVAILABILITY
    # =====================================================

    if intent == "availability":

        ai_response = generate_ai_response(

            user_message=message,

            intent=intent,

            confidence=confidence

        )


        return {
            "intent": intent,
            "confidence": confidence,
            "message": (
                ai_response
                if ai_response
                else
                "Tell me the product name and I can "
                "check its availability."
            )
        }


    # =====================================================
    # BRAND
    # =====================================================

    if intent == "brand_query":

        ai_response = generate_ai_response(

            user_message=message,

            intent=intent,

            confidence=confidence,

            extra_context=create_product_context()

        )


        return {
            "intent": intent,
            "confidence": confidence,
            "message": (
                ai_response
                if ai_response
                else
                "We currently feature brands including "
                "LS2, AGV and Dainese."
            )
        }


    # =====================================================
    # CATEGORY
    # =====================================================

    if intent == "category_query":

        ai_response = generate_ai_response(

            user_message=message,

            intent=intent,

            confidence=confidence,

            extra_context=create_product_context()

        )


        return {
            "intent": intent,
            "confidence": confidence,
            "message": (
                ai_response
                if ai_response
                else
                "We offer helmets, jackets, pants, "
                "gloves, boots and riding accessories."
            )
        }


    # =====================================================
    # RECOMMENDATION
    # =====================================================

    if intent == "recommendation":

        recommended = sorted(

            products,

            key=lambda product:
            product["price"]

        )[:3]


        context = json.dumps(

            recommended,

            ensure_ascii=False,

            indent=2

        )


        ai_response = generate_ai_response(

            user_message=message,

            intent=intent,

            confidence=confidence,

            extra_context=context

        )


        if ai_response:

            return {
                "intent": intent,
                "confidence": confidence,
                "message": ai_response
            }


        text = (
            "Here are a few helmets you could consider:\n\n"
        )


        for product in recommended:

            text += (

                f"🪖 {product['name']} — "
                f"₹{product['price']:,}\n"

            )


        return {
            "intent": intent,
            "confidence": confidence,
            "message": text
        }


    # =====================================================
    # CONTACT
    # =====================================================

    if intent == "contact":

        ai_response = generate_ai_response(

            user_message=message,

            intent=intent,

            confidence=confidence

        )


        return {
            "intent": intent,
            "confidence": confidence,
            "message": (
                ai_response
                if ai_response
                else
                "You can contact SNM Motoverse through "
                "the Contact section of our website."
            )
        }


    # =====================================================
    # GOODBYE
    # =====================================================

    if intent == "goodbye":

        ai_response = generate_ai_response(

            user_message=message,

            intent=intent,

            confidence=confidence

        )


        return {
            "intent": intent,
            "confidence": confidence,
            "message": (
                ai_response
                if ai_response
                else
                "Thanks for visiting SNM Motoverse! "
                "Ride safe 🏍️"
            )
        }


    # =====================================================
    # GENERAL AI RESPONSE
    # =====================================================

    ai_response = generate_ai_response(

        user_message=message,

        intent=intent,

        confidence=confidence,

        extra_context=create_product_context()

    )


    if ai_response:

        return {
            "intent": intent,
            "confidence": confidence,
            "message": ai_response
        }


    # =====================================================
    # FINAL FALLBACK
    # =====================================================

    return {
        "intent": intent,
        "confidence": confidence,
        "message": (
            "I can help you find helmets, riding gear, "
            "prices, sizes and product availability."
        )
    }