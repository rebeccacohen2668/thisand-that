import React, { useState, useEffect } from 'react';

const ALL_SENTENCES = [
  "לחיות במאדים 🚀 או בכדור הארץ אבל בלי אינטרנט 🌍📵",
  "לדעת מה יקרה בעוד 10 שנים 🔮 או לשכוח את כל מה שהיה לפני 10 שנים 🧠",
  "לחזור לגיל 20 בלי ניסוי חיים🎓 או לקפוץ ישר לגיל 80 עם ניסיון חיים 👵",
  "לגור בבית על עץ 🌳 או בבית מתחת לאדמה 🕳️",
  "לחיות בלי זמן (בלי שעון בכלל) ⏳❌ או עם לו״ז קשוח כל החיים 📅",
  "שכל מחשבה שלך תישמע בקול 🔊 או לשמוע את המחשבות של אחרים 🤯",
  "לטייל בצוללת🫥לעוף בשטח מעופף 🧠",
  " לגדל זימים 🕊️או לגדל כנפים ⏸️",
  "לדעת לנגן מושלם 🎹 או לדבר כל שפה בעולם 🌍",
  "לחיות בלי טלפון 📵 או בלי אנשים 😅",
  "לאכול מה שרוצים בלי להשמין 🍕✨ או לישון שעתיים ולהיות רעננה 😴✨",
  "להיות תמיד רגועה 😌 או תמיד נלהבת 🔥",
  "לחיות ליד הר געש 🌋 או ליד קרחון 🧊",
  "לחיות בעולם בלי שקרים 🙊 או בעולם בלי סודות 🤐",
  "להיתקע באי בודד 🏝️ עם ספרים או עם אנשים אבל בלי שקט 😵",
  "לקבל מיליון שקל עכשיו 💰 או 10 מיליון בעוד 10 שנים ⏳",
  "לדעת הכל 🎓 או להיות מאושרת בלי לדעת למה 😊",
  "לחיות בעבר 🏺 או בעתיד 🤖",
  "יום אחד בשנה שבו מותר לך להגיד הכל 😳 או יום אחד שבו אף אחד לא יכול להגיד כלום 🤫",
  "להיות הכי חכמה בחדר 🧠 או הכי מצחיקה 😂",
  "שכל יום יהיה הרפתקה 🎢 או שכל יום יהיה רגוע ונעים 🌿",
  "לאבד את הזיכרון כל לילה 🌙 או לדעת בדיוק מה יקרה מחר 🔁",
  "להיות מוקפת אנשים כל הזמן 👥 או להיות לבד אבל בשליטה מלאה 😌",
  "לחיות בלי לחץ בכלל 🧘‍♀️ או עם לחץ אבל עם הישגים גבוהים 🚀",
  "לגלות את האמת על הכל 🔍 או לחיות בשקט בלי לדעת 😶"
];

// רשימת צבעים עליזים לגב הכרטיסים
const CARD_COLORS = [
  'bg-red-400', 'bg-blue-400', 'bg-green-400', 'bg-yellow-400', 
  'bg-purple-400', 'bg-pink-400', 'bg-indigo-400', 'bg-teal-400', 
  'bg-orange-400', 'bg-cyan-400', 'bg-rose-400', 'bg-emerald-400'
];

export default function App() {
  const [cards, setCards] = useState([]);
  const [flippedCards, setFlippedCards] = useState(new Set());

  // פונקציית ערבוב מערך
  const shuffleArray = (array) => {
    const newArray = [...array];
    for (let i = newArray.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
    }
    return newArray;
  };

  // התחלת משחק חדש
  const startGame = () => {
    setFlippedCards(new Set());

    // בוחרים 20 משפטים אקראיים מתוך הרשימה (ללא כפילויות)
    const selectedSentences = shuffleArray(ALL_SENTENCES).slice(0, 20);
    
    // יצירת הכרטיסים
    const newCards = selectedSentences.map((text, index) => {
      const colorClass = CARD_COLORS[index % CARD_COLORS.length];
      return {
        id: index,
        text: text,
        number: index + 1,
        colorClass: colorClass
      };
    });

    setCards(newCards);
  };

  // הפעלה ראשונית
  useEffect(() => {
    startGame();
  }, []);

  // לחיצה על כרטיס - הופך או סוגר אותו
  const handleCardClick = (index) => {
    const newFlipped = new Set(flippedCards);
    if (newFlipped.has(index)) {
      newFlipped.delete(index);
    } else {
      newFlipped.add(index);
    }
    setFlippedCards(newFlipped);
  };

  return (
    <div dir="rtl" className="h-screen w-screen flex flex-col bg-slate-50 text-slate-800 font-sans p-2 md:p-4 overflow-hidden">
      {/* סגנונות CSS עבור הפיכת הכרטיס בתלת מימד */}
      <style>{`
        .perspective-1000 { perspective: 1000px; }
        .transform-style-3d { transform-style: preserve-3d; }
        .backface-hidden { backface-visibility: hidden; }
        .rotate-y-180 { transform: rotateY(180deg); }
      `}</style>

      <div className="w-full h-full max-w-7xl mx-auto flex flex-col min-h-0">
        
        {/* אזור כותרת */}
        <header className="flex-shrink-0 flex justify-between items-center mb-3 bg-white p-3 md:px-6 rounded-2xl shadow-sm border border-slate-100 text-center relative">
          <div className="flex flex-col items-start">
            <h1 className="text-xl md:text-3xl font-black bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              משחק זה או זה
            </h1>
            <p className="text-xs md:text-sm text-slate-500 mt-0.5 font-medium">
              לחצו על כרטיס כדי לגלות את השאלה
            </p>
          </div>
          
          <button 
            onClick={startGame}
            className="px-4 py-2 text-sm bg-blue-50 text-blue-700 font-bold rounded-xl border border-blue-200 hover:bg-blue-100 transition-colors shadow-sm whitespace-nowrap active:scale-95"
          >
            ערבב שאלות
          </button>
        </header>

        {/* רשת הכרטיסים */}
        <div className="flex-1 min-h-0 grid gap-2 md:gap-3 grid-cols-4 grid-rows-5 md:grid-cols-5 md:grid-rows-4">
          {cards.map((card, index) => {
            const isFlipped = flippedCards.has(index);

            return (
              <div 
                key={card.id} 
                onClick={() => handleCardClick(index)}
                className="perspective-1000 relative w-full h-full cursor-pointer group"
              >
                <div 
                  className={`w-full h-full duration-500 transform-style-3d absolute rounded-xl md:rounded-2xl shadow-sm transition-all
                    ${isFlipped ? 'rotate-y-180 shadow-md' : 'group-hover:-translate-y-1 group-hover:shadow-md'}
                  `}
                >
                  {/* צד אחורי (הצד הצבעוני עם המספר) */}
                  <div className={`absolute w-full h-full backface-hidden flex items-center justify-center rounded-xl md:rounded-2xl ${card.colorClass} border border-black/5`}>
                    <div className="absolute inset-1 md:inset-2 border-2 border-white/20 rounded-lg pointer-events-none"></div>
                    <span className="text-3xl md:text-5xl font-black text-white/90 drop-shadow-md">
                      {card.number}
                    </span>
                  </div>

                  {/* צד קדמי (הצד עם הטקסט שנחשף כשמסתובב) */}
                  <div 
                    className={`absolute w-full h-full backface-hidden rotate-y-180 flex items-center justify-center rounded-xl md:rounded-2xl p-1 md:p-2 transition-colors border-2 overflow-hidden bg-white border-blue-100 shadow-inner`}
                  >
                    {card.text.includes(' או ') ? (
                      <div className="flex flex-col items-center justify-center w-full h-full gap-0.5 sm:gap-1">
                        <span className="w-full px-0.5 text-balance text-[9px] min-[380px]:text-[10px] sm:text-[11px] md:text-xs lg:text-sm font-bold text-center leading-[1.15] text-blue-700">
                          {card.text.split(' או ')[0]}
                        </span>
                        
                        <div className="flex-shrink-0 px-1.5 py-0.5 rounded-full text-[8px] min-[380px]:text-[9px] sm:text-[10px] font-black shadow-sm bg-slate-100 text-slate-500">
                          או
                        </div>
                        
                        <span className="w-full px-0.5 text-balance text-[9px] min-[380px]:text-[10px] sm:text-[11px] md:text-xs lg:text-sm font-bold text-center leading-[1.15] text-purple-700">
                          {card.text.split(' או ')[1]}
                        </span>
                      </div>
                    ) : (
                      <p className="w-full px-0.5 text-balance text-[9px] min-[380px]:text-[10px] sm:text-[11px] md:text-xs lg:text-sm font-bold text-center leading-[1.15] text-slate-800">
                        {card.text}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </div>
  );
}
