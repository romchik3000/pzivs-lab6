from flask import Blueprint, jsonify
from app.db.locations import location_all

bp = Blueprint("locations", __name__)


@bp.get("/all")
def all_locations():
    locations = location_all()
    return jsonify({"data": locations}), 200