from flask import request, jsonify
from . import login
from db import users

@login.route("/api/logininfo", methods=["POST", "OPTIONS"])
def login_info():
    if request.method == "OPTIONS":
       
        return jsonify({"message": "CORS preflight passed"}), 200

    data = request.get_json()
    email = data.get("email")
    password = data.get("password")

    if not email or not password:
        return jsonify({"msg": "Missing email or password"}), 400

    user = users.find_one({"email": email})
    if not user:
        return jsonify({"msg": "User not found"}), 404

    if user["password"] == password:
        return jsonify({"msg": "Login successful"}), 200
    else:
        return jsonify({"msg": "Invalid credentials"}), 401
