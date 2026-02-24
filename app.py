from flask import Flask, render_template, request, jsonify


app = Flask(__name__)


def calculate_flames(name1: str, name2: str) -> str:
    """
    Core FLAMES calculation.
    1. Clean the names (lowercase, remove spaces).
    2. Remove common letters.
    3. Count remaining letters.
    4. Apply FLAMES elimination logic.
    Returns one of: Friends, Love, Affection, Marriage, Enemies, Siblings.
    """
    # Step 1: Clean up names
    n1 = name1.replace(" ", "").lower()
    n2 = name2.replace(" ", "").lower()

    if not n1 or not n2:
        raise ValueError("Both names must contain at least one letter.")

    # Step 2: Count letters and remove common ones
    from collections import Counter

    c1 = Counter(n1)
    c2 = Counter(n2)

    # Remove common characters by reducing counts in both counters
    common_chars = set(c1.keys()) & set(c2.keys())
    for ch in common_chars:
        m = min(c1[ch], c2[ch])
        c1[ch] -= m
        c2[ch] -= m

    # Step 3: Remaining letters count
    remaining_count = sum(c1.values()) + sum(c2.values())

    # Edge case: if everything cancels out, we still run FLAMES with count 1
    if remaining_count == 0:
        remaining_count = 1

    # Step 4: FLAMES elimination
    flames_letters = ["F", "L", "A", "M", "E", "S"]

    idx = 0
    while len(flames_letters) > 1:
        # (remaining_count - 1) because we start counting from current index
        idx = (idx + remaining_count - 1) % len(flames_letters)
        flames_letters.pop(idx)

    final_letter = flames_letters[0]

    mapping = {
        "F": "Friends",
        "L": "Love",
        "A": "Affection",
        "M": "Marriage",
        "E": "Enemies",
        "S": "Siblings",
    }
    return mapping[final_letter]


@app.route("/")
def index():
    """Serve the main Love Flames page."""
    return render_template("index.html")


@app.route("/flames", methods=["POST"])
def flames():
    """
    POST /flames
    Expects JSON:
    {
      "name1": "Kishore",
      "name2": "Priya"
    }
    Returns:
    {
      "result": "Love"
    }
    """
    try:
        data = request.get_json(silent=True)
        if data is None:
            return jsonify({"error": "Request body must be valid JSON."}), 400

        name1 = data.get("name1", "")
        name2 = data.get("name2", "")

        if not isinstance(name1, str) or not isinstance(name2, str):
            return jsonify({"error": "Both name1 and name2 must be strings."}), 400

        # Basic validation to avoid absurdly long inputs
        name1 = name1.strip()
        name2 = name2.strip()
        if not name1 or not name2:
            return jsonify({"error": "Both names are required."}), 400
        if len(name1) > 100 or len(name2) > 100:
            return jsonify({"error": "Names should be 100 characters or less."}), 400

        result = calculate_flames(name1, name2)
        return jsonify({"result": result})

    except ValueError as ve:
        # Validation error from calculate_flames
        return jsonify({"error": str(ve)}), 400
    except Exception:
        # Generic fallback (avoid leaking internals)
        return jsonify({"error": "Something went wrong while calculating FLAMES."}), 500


if __name__ == "__main__":
    # Run the development server
    app.run(debug=True)

