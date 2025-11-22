const { exec } = require('child_process');
const { promisify } = require('util');
const execAsync = promisify(exec);

class Translator {
  async translate(text, targetLanguage) {
    try {
      // Escape text for command line
      const escapedText = text.replace(/"/g, '\\"');
      
      // Call Python script with deep-translator
      const { stdout, stderr } = await execAsync(
        `python translate_service.py "${escapedText}" "${targetLanguage}"`
      );

      if (stderr) {
        console.error('Python stderr:', stderr);
      }

      const result = JSON.parse(stdout);
      
      if (!result.success) {
        throw new Error(result.error || 'Translation failed');
      }

      return result.translation;
    } catch (error) {
      console.error('Translation error:', error.message);
      throw new Error('Failed to translate text');
    }
  }


}

module.exports = Translator;
