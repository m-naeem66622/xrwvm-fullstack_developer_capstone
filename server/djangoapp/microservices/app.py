from flask import Flask, jsonify
from nltk.sentiment import SentimentIntensityAnalyzer
from urllib.parse import unquote
import os

app = Flask('Sentiment Analyzer')
sia = SentimentIntensityAnalyzer()

@app.get('/')
def home():
    return 'Welcome to the Sentiment Analyzer. Use /analyze/text to get the sentiment'

@app.get('/analyze/<path:input_txt>')
def analyze_sentiment(input_txt):
    scores = sia.polarity_scores(unquote(input_txt))
    pos, neg, neu = float(scores['pos']), float(scores['neg']), float(scores['neu'])
    sentiment = 'positive'
    if neg > pos and neg > neu:
        sentiment = 'negative'
    elif neu > neg and neu > pos:
        sentiment = 'neutral'
    return jsonify({'sentiment': sentiment, 'scores': scores})

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=int(os.getenv('PORT', '5050')))
