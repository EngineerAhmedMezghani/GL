from app import create_app

app = create_app()

if __name__ == "__main__":
    # debug=True permet de voir les erreurs en direct et de redémarrer automatiquement
    app.run(debug=True, port=5000)