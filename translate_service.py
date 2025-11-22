import sys
import json
from deep_translator import GoogleTranslator

def translate(text, target_language):
    try:
        translator = GoogleTranslator(source='auto', target=target_language)
        result = translator.translate(text)
        return result
    except Exception as e:
        raise Exception(f"Translation failed: {str(e)}")

if __name__ == "__main__":
    if len(sys.argv) != 3:
        print(json.dumps({"error": "Usage: python translate_service.py <text> <target_language>"}))
        sys.exit(1)
    
    text = sys.argv[1]
    target_language = sys.argv[2]
    
    try:
        translated = translate(text, target_language)
        print(json.dumps({"success": True, "translation": translated}))
    except Exception as e:
        print(json.dumps({"success": False, "error": str(e)}))
        sys.exit(1)
