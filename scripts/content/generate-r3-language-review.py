#!/usr/bin/env python3
"""Build original R3 study aids from reviewed lesson topics. No source PDFs are published."""
from pathlib import Path
import json
ROOT = Path(__file__).resolve().parents[2]
lessons = {
 "hindi": {
  "title": "Hindi R3 · वर्णमाला, संज्ञा और कंजूस और सोना",
  "sources": [{"reference": "Grade IX Hindi R3 examination portions", "scope": "Prescribed topics"},
   {"reference": "https://ncert.nic.in/textbook/pdf/reva102.pdf", "scope": "कंजूस और सोना की कथा"}],
  "sections": [
   ["वर्णमाला", "स्वर और व्यंजन वर्णमाला के मुख्य वर्ग हैं। स्वर के उच्चारण में वायु का मार्ग अपेक्षाकृत खुला रहता है। व्यंजन के उच्चारण में मुख के किसी स्थान पर अवरोध होता है। अ और आ की ध्वनियों की तुलना करके लिखें।"],
   ["व्यंजन वर्ग", "क-वर्ग में क, ख, ग, घ, ङ आते हैं। च-वर्ग में च, छ, ज, झ, ञ; ट-वर्ग में ट, ठ, ड, ढ, ण; त-वर्ग में त, थ, द, ध, न; प-वर्ग में प, फ, ब, भ, म आते हैं। क्ष जैसे संयुक्त व्यंजन में एक से अधिक व्यंजनों का मेल होता है।"],
   ["संज्ञा", "किसी व्यक्ति, वस्तु, स्थान, समूह या भाव के नाम को संज्ञा कहते हैं। दिल्ली व्यक्तिवाचक, शहर जातिवाचक, मिठास भाववाचक, पानी द्रव्यवाचक और सेना समूहवाचक संज्ञा के उदाहरण हैं। शब्द का भेद पहचानते समय वाक्य में उसका अर्थ देखें।"],
   ["कंजूस और सोना", "कंजूस ने अपनी जमीन बेचकर सोना खरीदा और उसके टुकड़ों को गलाकर एक गोला बनाया। उसने गोला जमीन में गाड़ दिया और रोज उसे देखने जाता था। चोरी होने पर पड़ोसी ने उसकी जगह पत्थर रखकर देखने की सलाह दी, क्योंकि उसने सोने का उपयोग कभी किया ही नहीं था।"],
   ["कथा का आशय", "कथा में धन के सदुपयोग का महत्त्व सामने आता है। उत्तर में कंजूस की आदत, उसके नुकसान और पड़ोसी की सलाह को क्रम से समझाएँ।"]
  ],
  "qa": ["पड़ोसी की सलाह से कंजूस को क्या समझना चाहिए?", "कंजूस ने सोने को केवल देखने के लिए रखा था। पड़ोसी की सलाह से धन के उपयोग का महत्त्व स्पष्ट होता है।"]
 },
 "kannada": {
  "title": "ಕನ್ನಡ R3 · ಆದರ್ಶ ಮಾನವ ವ್ಯಕ್ತಿತ್ವ ಮತ್ತು ಹ…ಮ್ಮರ",
  "sources": [{"reference": "Grade IX Kannada R3 examination portions", "scope": "Lesson title and bridge course; poem title needs confirmation from the original page"}],
  "sections": [
   ["ಆದರ್ಶ ಮಾನವ ವ್ಯಕ್ತಿತ್ವ", "ವ್ಯಕ್ತಿತ್ವವನ್ನು ತಿಳಿಯಲು ವ್ಯಕ್ತಿಯ ನಡೆ, ಮಾತು ಮತ್ತು ಇತರರೊಂದಿಗೆ ಇರುವ ಸಂಬಂಧವನ್ನು ಗಮನಿಸಿ. ಪಾಠದ ಘಟನೆಯಿಂದ ಗುಣವನ್ನು ಗುರುತಿಸಿ. ಪಾಠದ ಮೂಲ ಪ್ರತಿಯೊಂದಿಗೆ ಘಟನೆಗಳ ಕ್ರಮವನ್ನು ಪರಿಶೀಲಿಸಿ."],
   ["ಪಾತ್ರ ಮತ್ತು ಘಟನೆ", "ಯಾರು, ಏನು ಮಾಡಿದರು, ಏಕೆ ಮಾಡಿದರು ಎಂಬ ಪ್ರಶ್ನೆಗಳಿಗೆ ಉತ್ತರ ಹುಡುಕಿ. ಗುಣವನ್ನು ಹೇಳಿದ ನಂತರ ಅದಕ್ಕೆ ಪಾಠದ ಸಾಕ್ಷ್ಯ ನೀಡಿ."],
   ["ಹ…ಮ್ಮರ · ಶೀರ್ಷಿಕೆ ಪರಿಶೀಲನೆ", "ಪರೀಕ್ಷಾ ಪಟ್ಟಿಯ ಪ್ರತಿಯಲ್ಲಿ ಶೀರ್ಷಿಕೆ ಅಸ್ಪಷ್ಟವಾಗಿದೆ. ಪಠ್ಯಪುಸ್ತಕದಲ್ಲಿ ಶೀರ್ಷಿಕೆಯನ್ನು ಪರಿಶೀಲಿಸಿ. ಹೆಮ್ಮರ ಎಂಬ ಓದು ಸಾಧ್ಯ, ಆದರೆ ದೃಢಪಟ್ಟಿಲ್ಲ. ಕವಿತೆಯ ವಿಷಯ ಅಥವಾ ಕವಿಯ ಕುರಿತು ಮೂಲ ಪದ್ಯವಿಲ್ಲದೆ ನಿರ್ಣಯಿಸಬೇಡಿ."],
   ["ಸೇತುಬಂಧ ಅಭ್ಯಾಸ", "ಅಪರಿಚಿತ ಗದ್ಯವನ್ನು ಓದಿ ಮುಖ್ಯ ವಿಚಾರವನ್ನು ಗುರುತಿಸಿ. ಪದಗಳ ಅರ್ಥವನ್ನು ಸಂದರ್ಭದಿಂದ ಊಹಿಸಿ. ಉತ್ತರಕ್ಕೆ ಗದ್ಯದ ಸಾಕ್ಷ್ಯವನ್ನು ಬಳಸಿ."]
  ],
  "qa": ["ಪಾತ್ರದ ಗುಣವನ್ನು ಹೇಗೆ ಸಮರ್ಥಿಸಬೇಕು?", "ಪಾಠದಲ್ಲಿನ ಒಂದು ಘಟನೆಯನ್ನು ಉಲ್ಲೇಖಿಸಿ, ಆ ಘಟನೆಯು ಪಾತ್ರದ ಗುಣವನ್ನು ಹೇಗೆ ತೋರಿಸುತ್ತದೆ ಎಂದು ವಿವರಿಸಬೇಕು."]
 }
}
for language, data in lessons.items():
 ident = f"grade-9-{language}-r3-reviewed"
 folder = ROOT / "content/editions" / ident
 manifest = json.loads((folder/"manifest.json").read_text())
 manifest.update(title=data["title"], sources=data["sources"])
 (folder/"manifest.json").write_text(json.dumps(manifest,ensure_ascii=False,indent=2)+"\n")
 image = f"![{data['title']}](__GRID_BASE__/media/grid-{language}-r3-reviewed.svg)"
 sections = data["sections"]
 academic = "## Study guide\n\n"+image+"\n\n"+"\n\n".join("## "+h+"\n\n"+b for h,b in sections)+"\n\n## Practice with answer\n\n### "+data["qa"][0]+"\n\n"+data["qa"][1]+"\n"
 revision = "## Revision guide\n\n"+"\n\n".join("- **"+h+"** — "+b for h,b in sections)+"\n\n"+image+"\n\n**"+data["qa"][0]+"**\n\n"+data["qa"][1]+"\n"
 recall = "## Recall checklist\n\n"+"\n".join("- **"+h+"** — "+b.split("।" if language == "hindi" else ".")[0].rstrip(".।") + ("।" if language == "hindi" else ".") for h,b in sections)+"\n\n"+image+"\n\n## Test yourself\n\n"+data["qa"][0]+"\n"
 for tier, body in (("academic",academic),("revision",revision),("recall",recall)):
  (folder/(tier+".md")).write_text(body)
  chapter = ROOT/"content/chapters"/(ident+"-grid-"+tier+".md")
  front = chapter.read_text().split("---",2)[1]
  front = "\n".join("title: "+json.dumps(data["title"],ensure_ascii=False) if line.startswith("title:") else line for line in front.split("\n"))
  chapter.write_text("---"+front+"---\n"+body)
 svg = ROOT/"public/media"/f"grid-{language}-r3-reviewed.svg"
 import re
 text = svg.read_text()
 text = re.sub(r"<title>.*?</title>", "<title>"+data["title"]+"</title>", text, count=1)
 svg.write_text(text)
