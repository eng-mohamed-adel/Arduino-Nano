import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

const resources = {
  en: {
    translation: {
      "title": "Learn Arduino Nano",
      "subtitle": "Explore electronics like never before",
      "loading": "Initializing Space Systems...",
      "start_journey": "Start Journey",
      "components": {
        "atmega": "ATmega328P Microcontroller",
        "atmega_desc": "The brain of the Arduino. It executes your code and processes data.",
        "usb": "Mini-B USB Port",
        "usb_desc": "Used to connect the Arduino to your computer for programming and power.",
        "digital": "Digital Pins (D0-D13)",
        "digital_desc": "Can be used as inputs (switches) or outputs (LEDs).",
        "analog": "Analog Pins (A0-A7)",
        "analog_desc": "Read analog signals like sensors (temperature, light).",
        "power": "Power Pins (5V, 3.3V, GND)",
        "power_desc": "Provide power to external components.",
        "reset": "Reset Button",
        "reset_desc": "Restarts the program running on the Arduino.",
        "regulator": "Voltage Regulator",
        "regulator_desc": "Keeps the voltage steady at 5V to protect the board.",
        "crystal": "Crystal Oscillator",
        "crystal_desc": "The clock that keeps time for the microcontroller (16MHz)."
      },
      "sections": {
        "explorer": "Nano Explorer",
        "specs": "Specifications",
        "breadboard": "Breadboard Lab",
        "led": "LED Guide",
        "resistor": "Resistor Calc",
        "lcd": "LCD 16x2"
      },
      "resistor": {
        "title": "Resistor Guide & Calculator",
        "subtitle": "Calculate resistance and see it in 3D",
        "calculator": "Resistance Calculator",
        "bands": "Bands",
        "value": "Resistance Value",
        "tolerance": "Tolerance",
        "open_calculator": "Open Calculator",
        "open_guide": "Open Guide",
        "open_lab": "Open Lab",
        "open_details": "Open Details",
        "open_specs": "Open Specs",
        "open_lcd": "Open LCD Guide",
        "colors": {
            "black": "Black",
            "brown": "Brown",
            "red": "Red",
            "orange": "Orange",
            "yellow": "Yellow",
            "green": "Green",
            "blue": "Blue",
            "violet": "Violet",
            "grey": "Grey",
            "white": "White",
            "gold": "Gold",
            "silver": "Silver"
        }
      },
      "lcd": {
        "title": "LCD 16x2 I2C Display",
        "subtitle": "A liquid-crystal display (LCD) with an I2C interface for easy connection using only 2 data pins.",
        "parts": {
            "screen": "LCD Screen",
            "screen_desc": "Displays 16 characters per line across 2 lines.",
            "pins": "I2C Interface Pins",
            "pins_desc": "Uses only 4 pins: VCC (5V), GND, SDA (Data), and SCL (Clock)."
        },
        "game": {
            "play_now": "Play Now",
            "jump_switch": "JUMP / SWITCH",
            "exit": "EXIT",
            "instructions": "Tap or Spacebar to move",
            "game_over": "GAME OVER",
            "score": "Score"
        }
      },
      "led": {
        "title": "Light Emitting Diode (LED)",
        "subtitle": "Understanding polarity and light emission",
        "choose_color": "Choose LED Color",
        "colors": {
            "red": "Red",
            "yellow": "Yellow",
            "blue": "Blue",
            "green": "Green"
        },
        "parts": {
          "bulb": "Epoxy Lens (Bulb)",
          "bulb_desc": "Protects the internal semiconductor and focuses the light. Note the flat spot on the side indicating the negative lead.",
          "anode": "Anode (+)",
          "anode_desc": "The Positive (+) leg. It is longer than the cathode. Connect this to power (usually via a resistor).",
          "cathode": "Cathode (-)",
          "cathode_desc": "The Negative (-) leg. It is shorter and usually near the flat side of the bulb. Connect this to Ground (GND).",
          "semiconductor": "Semiconductor Die",
          "semiconductor_desc": "The tiny chip inside that actually produces light when electricity flows through it."
        }
      },
      "breadboard": {
        "title": "Breadboard Laboratory",
        "subtitle": "Prototype circuits without soldering",
        "build_circuit": "Build Demo Circuit",
        "reset_circuit": "Reset Circuit",
        "parts": {
          "power_rails": "Power Rails (+/-)",
          "power_rails_desc": "The long vertical strips on the sides. Used to distribute power (VCC and GND) to the entire circuit.",
          "terminal_strips": "Terminal Strips",
          "terminal_strips_desc": "The main area where components are placed. Each row of 5 holes is electrically connected.",
          "center_gap": "Center Gap",
          "center_gap_desc": "Isolates the two sides of the board. Perfect for placing IC chips or straddling components.",
          "rows_cols": "Rows & Columns",
          "rows_cols_desc": "Columns in power rails are connected vertically. Rows in terminal strips are connected horizontally (5 holes)."
        }
      },
      "specs_card": {
        "title": "Technical Specs",
        "microcontroller": "Microcontroller: ATmega328",
        "voltage": "Operating Voltage: 5V",
        "flash": "Flash Memory: 32KB",
        "sram": "SRAM: 2KB",
        "clock": "Clock Speed: 16MHz"
      },
      "lessons": {
        "basics": "Basics",
        "pins": "Pins & GPIO",
        "sensors": "Sensors",
        "motors": "Motors",
        "displays": "Displays",
        "robotics": "Robotics"
      },
      "footer": "Powered by Embedded EG – Teaching the next generation of innovators."
    }
  },
  ar: {
    translation: {
      "title": "تعلم أردوينو نانو",
      "subtitle": "اكتشف الإلكترونيات كما لم ترها من قبل",
      "loading": "جاري تهيئة أنظمة الفضاء...",
      "start_journey": "ابدأ الرحلة",
      "components": {
        "atmega": "المتحكم الدقيق ATmega328P",
        "atmega_desc": "عقل الأردوينو. يقوم بتنفيذ الكود ومعالجة البيانات.",
        "usb": "منفذ USB Mini-B",
        "usb_desc": "يستخدم لتوصيل الأردوينو بالكمبيوتر للبرمجة والطاقة.",
        "digital": "المنافذ الرقمية (D0-D13)",
        "digital_desc": "يمكن استخدامها كمدخلات (مفاتيح) أو مخرجات (LEDs).",
        "analog": "المنافذ التناظرية (A0-A7)",
        "analog_desc": "تقرأ الإشارات التناظرية مثل الحساسات (الحرارة، الضوء).",
        "power": "منافذ الطاقة (5V, 3.3V, GND)",
        "power_desc": "توفر الطاقة للمكونات الخارجية.",
        "reset": "زر إعادة التشغيل",
        "reset_desc": "يعيد تشغيل البرنامج الموجود على الأردوينو.",
        "regulator": "منظم الجهد",
        "regulator_desc": "يحافظ على ثبات الجهد عند 5 فولت لحماية اللوحة.",
        "crystal": "مذبذب الكريستال",
        "crystal_desc": "الساعة التي تحافظ على الوقت للمتحكم الدقيق (16 ميجاهرتز)."
      },
      "sections": {
        "explorer": "مستكشف النانو",
        "specs": "المواصفات",
        "breadboard": "معمل لوحة التجارب",
        "led": "دليل الليد (LED)",
        "resistor": "حاسبة المقاومة",
        "lcd": "شاشة LCD"
      },
      "resistor": {
        "title": "دليل وحاسبة المقاومة",
        "subtitle": "احسب المقاومة وشاهدها بتقنية ثلاثية الأبعاد",
        "calculator": "حاسبة المقاومة",
        "bands": "عدد النطاقات",
        "value": "قيمة المقاومة",
        "tolerance": "نسبة الخطأ (التفاوت)",
        "open_calculator": "فتح الحاسبة",
        "open_guide": "فتح الدليل",
        "open_lab": "فتح المعمل",
        "open_details": "فتح التفاصيل",
        "open_lcd": "فتح دليل الشاشة",
        "colors": {
            "black": "أسود",
            "brown": "بني",
            "red": "أحمر",
            "orange": "برتقالي",
            "yellow": "أصفر",
            "green": "أخضر",
            "blue": "أزرق",
            "violet": "بنفسجي",
            "grey": "رمادي",
            "white": "أبيض",
            "gold": "ذهبي",
            "silver": "فضي"
        }
      },
      "lcd": {
        "title": "شاشة LCD 16x2 I2C",
        "subtitle": "شاشة الكريستال السائل (LCD) مع واجهة I2C لتوصيل سهل باستخدام دبوسين للبيانات فقط.",
        "parts": {
            "screen": "الشاشة",
            "screen_desc": "تعرض 16 حرفًا في كل سطر عبر سطرين.",
            "pins": "دبابيس واجهة I2C",
            "pins_desc": "تستخدم 4 دبابيس فقط: VCC (5 فولت)، GND، SDA (البيانات)، و SCL (الساعة)."
        },
        "game": {
            "play_now": "العب الآن",
            "jump_switch": "قفز / تبديل",
            "exit": "خروج",
            "instructions": "اضغط أو استخدم المسافة للتحرك",
            "game_over": "انتهت اللعبة",
            "score": "النتيجة"
        }
      },
      "led": {
        "title": "الصمام الثنائي الباعث للضوء (LED)",
        "subtitle": "فهم القطبية وانبعاث الضوء",
        "choose_color": "اختر لون الليد",
        "colors": {
            "red": "أحمر",
            "yellow": "أصفر",
            "blue": "أزرق",
            "green": "أخضر"
        },
        "parts": {
          "bulb": "العدسة (الجسم)",
          "bulb_desc": "تحمي الموصل الداخلي وتركز الضوء. لاحظ الحافة المسطحة على الجانب التي تشير إلى الطرف السالب.",
          "anode": "الأنود (الموجب +)",
          "anode_desc": "الطرف الموجب (+). هو الساق الأطول. يتم توصيله بالطاقة (عادة عبر مقاومة).",
          "cathode": "الكاثود (السالب -)",
          "cathode_desc": "الطرف السالب (-). هو الساق الأقصر ويقع عادة بجوار الحافة المسطحة. يتم توصيله بالأرضي (GND).",
          "semiconductor": "شريحة أشباه الموصلات",
          "semiconductor_desc": "الرقاقة الصغيرة بالداخل التي تنتج الضوء فعلياً عند مرور التيار الكهربائي."
        }
      },
      "breadboard": {
        "title": "معمل لوحة التجارب",
        "subtitle": "صمم الدوائر الإلكترونية بدون لحام",
        "build_circuit": "بناء دائرة تجريبية",
        "reset_circuit": "إعادة تعيين الدائرة",
        "parts": {
          "power_rails": "مسارات الطاقة (+/-)",
          "power_rails_desc": "الشرائط الطويلة على الجوانب. تستخدم لتوزيع الطاقة (الموجب والسالب) للدائرة بأكملها.",
          "terminal_strips": "شرائط التوصيل",
          "terminal_strips_desc": "المنطقة الرئيسية لوضع المكونات. كل صف مكون من 5 ثقوب متصل كهربائياً ببعضه.",
          "center_gap": "الفجوة الوسطى",
          "center_gap_desc": "تعزل جانبي اللوحة عن بعضهما. مثالية لوضع الرقائق الإلكترونية (ICs) أو المكونات العريضة.",
          "rows_cols": "الصفوف والأعمدة",
          "rows_cols_desc": "الأعمدة في مسارات الطاقة متصلة رأسياً. الصفوف في شرائط التوصيل متصلة أفقياً (5 ثقوب)."
        }
      },
      "specs_card": {
        "title": "المواصفات الفنية",
        "microcontroller": "المتحكم: ATmega328",
        "voltage": "جهد التشغيل: 5 فولت",
        "flash": "ذاكرة فلاش: 32 كيلوبايت",
        "sram": "SRAM: 2 كيلوبايت",
        "clock": "السرعة: 16 ميجاهرتز"
      },
      "lessons": {
        "basics": "الأساسيات",
        "pins": "المنافذ",
        "sensors": "الحساسات",
        "motors": "المحركات",
        "displays": "الشاشات",
        "robotics": "الروبوتات"
      },
      "footer": "بدعم من Embedded EG – تعليم الجيل القادم من المبتكرين."
    }
  }
};

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: "en",
    interpolation: {
      escapeValue: false
    }
  });

export default i18n;
