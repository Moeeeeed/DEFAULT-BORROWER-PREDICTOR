from flask import Blueprint, request, jsonify
from db import users
from .  import auth_blueprint

@auth_blueprint.route("/api/createaccount", methods=["POST"])
def submitUserdata():
    data = request.get_json()
    if data:
        username = data.get("username")
        password = data.get("password")
        email = data.get("email")
        age = data.get("age")

        if users.find_one({"email": email}):
            return jsonify({"message": "User already exists"}), 200
        else:
            users.insert_one({
                "username": username,
                "email": email,
                "password": password,
                "age": int(age)
            })
            return jsonify({"message": "Account created successfully!"}), 200

    return jsonify({"message": "Invalid data"}), 400
