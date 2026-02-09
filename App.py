from flask import Flask, request, jsonify
from flask_cors import CORS
from textblob import TextBlob
import requests
from bs4 import BeautifulSoup

app = Flask(__name__)
CORS(app) # Allows your frontend to talk to this backend securely

@app.route('/analyze', methods=['POST'])
def analyze_sentiment():
    data = request.json
    product_url = data.get('url')
    
    # Simple example scraper logic (Real Amazon/Flipkart scraping needs Selenium/Headers)
    # For now, let's simulate the analysis of a "Review" text
    review_text = data.get('text', "")
    analysis = TextBlob(review_text)
    
    # Determine Sentiment
    if analysis.sentiment.polarity > 0:
        sentiment = "Positive"
    elif analysis.sentiment.polarity == 0:
        sentiment = "Neutral"
    else:
        sentiment = "Negative"

    return jsonify({
        "sentiment": sentiment,
        "score": round(analysis.sentiment.polarity, 2),
        "subjectivity": round(analysis.sentiment.subjectivity, 2)
    })

if __name__ == "__main__":
    app.run(debug=True)