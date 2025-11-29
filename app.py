from flask import Flask, render_template, jsonify, request
import random

app = Flask(__name__)

ROWS, COLS = 10, 10

def generate_maze():
    maze = [[0 if random.random() > 0.25 else 1 for _ in range(COLS)] for _ in range(ROWS)]
    maze[0][0] = 0  # start
    maze[ROWS-1][COLS-1] = 0  # goal
    return maze

maze = generate_maze()
player_pos = [0, 0]
goal_pos = [ROWS-1, COLS-1]

@app.route("/")
def index():
    return render_template("index.html")

@app.route("/get_maze")
def get_maze():
    return jsonify({"maze": maze, "player": player_pos, "goal": goal_pos})

@app.route("/move", methods=["POST"])
def move():
    global player_pos
    data = request.json
    dx, dy = data.get("dx"), data.get("dy")
    new_x = player_pos[0] + dx
    new_y = player_pos[1] + dy
    if 0 <= new_x < ROWS and 0 <= new_y < COLS:
        if maze[new_x][new_y] == 0:
            player_pos = [new_x, new_y]
    won = player_pos == goal_pos
    return jsonify({"player": player_pos, "won": won})

@app.route("/reset", methods=["POST"])
def reset():
    global maze, player_pos
    maze = generate_maze()
    player_pos = [0,0]
    return jsonify({"maze": maze, "player": player_pos, "goal": goal_pos})

if __name__ == "__main__":
    app.run(debug=True)
