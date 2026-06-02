import os
from flask import Flask, render_template, request, redirect, url_for, flash

app = Flask(__name__)
app.config['SECRET_KEY'] = os.urandom(24)

# Import database utilities
from db import get_db_connection, init_db, insert_message

# Ensure database is initialized
with app.app_context():
    init_db()

@app.route('/')
def index():
    # Load static experience data
    experiences = [
        {
            "role": "UI/UX Designer",
            "company": "NexaThread Pvt Ltd",
            "duration": "2023 - Present",
            "details": "Designed user-centric interfaces and improved user experience for multiple client projects."
        }
    ]
    return render_template('index.html', experiences=experiences)

@app.route('/contact', methods=['POST'])
def contact():
    name = request.form.get('name')
    email = request.form.get('email')
    subject = request.form.get('subject')
    message = request.form.get('message')
    # Insert into database using helper
    if insert_message(name, email, subject, message):
        flash('Thank you for reaching out! I will get back to you soon.', 'success')
    else:
        flash('Failed to submit your message. Please try again.', 'danger')
    return redirect(url_for('index'))

if __name__ == '__main__':
    app.run(debug=True, host='0.0.0.0', port=5000)
