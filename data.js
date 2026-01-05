// ข้อมูลหนังสือเก็บในรูปแบบ JavaScript Object
const books = [
    {
        id: 1,
        title: "ชีวิตของ Steve Jobs",
        description: "เรื่องราวชีวิตและการสร้างสรรค์ของสตีฟ จ็อบส์ ผู้ก่อตั้ง Apple",
        image: "https://via.placeholder.com/200x300?text=Steve+Jobs",
        price: 450,
        rating: 4.5,
        category: "ชีวประวัติ",
        isPromotion: false,
        isBestSeller: true
    },
    {
        id: 2,
        title: "Atomic Habits",
        description: "วิธีง่ายๆ ในการสร้างนิสัยที่ดีและเลิกนิสัยที่ไม่ดี",
        image: "https://via.placeholder.com/200x300?text=Atomic+Habits",
        price: 350,
        rating: 4.8,
        category: "พัฒนาตนเอง",
        isPromotion: true,
        isBestSeller: true
    },
    {
        id: 3,
        title: "The Midnight Library",
        description: "นิยายแฟนตาซีเกี่ยวกับชีวิตทางเลือกและการเลือกทำให้ชีวิตมีความหมาย",
        image: "https://via.placeholder.com/200x300?text=Midnight+Library",
        price: 320,
        rating: 4.6,
        category: "นิยาย",
        isPromotion: false,
        isBestSeller: true
    },
    {
        id: 4,
        title: "Sapiens",
        description: "ประวัติศาสตร์ย่อของมนุษยชาติจากอดีตถึงปัจจุบัน",
        image: "https://via.placeholder.com/200x300?text=Sapiens",
        price: 480,
        rating: 4.7,
        category: "ประวัติศาสตร์",
        isPromotion: true,
        isBestSeller: true
    },
    {
        id: 5,
        title: "The Art of War",
        description: "กลวิธีทางทหารโบราณที่นำไปใช้ในธุรกิจและชีวิตประจำวัน",
        image: "https://via.placeholder.com/200x300?text=Art+of+War",
        price: 280,
        rating: 4.4,
        category: "ปรัชญา",
        isPromotion: false,
        isBestSeller: false
    },
    {
        id: 6,
        title: "Thinking, Fast and Slow",
        description: "การตัดสินใจและวิธีคิดของมนุษย์ในการแก้ปัญหา",
        image: "https://via.placeholder.com/200x300?text=Thinking+Fast+Slow",
        price: 420,
        rating: 4.6,
        category: "จิตวิทยา",
        isPromotion: true,
        isBestSeller: false
    },
    {
        id: 7,
        title: "The Great Gatsby",
        description: "นิยายคลาสสิกเกี่ยวกับความรักและความฝันในยุค 1920s",
        image: "https://via.placeholder.com/200x300?text=Great+Gatsby",
        price: 290,
        rating: 4.5,
        category: "นิยาย",
        isPromotion: false,
        isBestSeller: true
    },
    {
        id: 8,
        title: "Educated",
        description: "เรื่องราวการศึกษาและการเอาตัวรอดของผู้หญิงคนหนึ่ง",
        image: "https://via.placeholder.com/200x300?text=Educated",
        price: 400,
        rating: 4.7,
        category: "ชีวประวัติ",
        isPromotion: false,
        isBestSeller: true
    },
    {
        id: 9,
        title: "The Lean Startup",
        description: "วิธีสร้างธุรกิจเริ่มต้นให้ประสบความสำเร็จด้วยวิธีการ Lean",
        image: "https://via.placeholder.com/200x300?text=Lean+Startup",
        price: 380,
        rating: 4.5,
        category: "ธุรกิจ",
        isPromotion: true,
        isBestSeller: false
    },
    {
        id: 10,
        title: "1984",
        description: "นิยายดิสโทเปียที่เตือนสติเกี่ยวกับการควบคุมอำนาจ",
        image: "https://via.placeholder.com/200x300?text=1984",
        price: 310,
        rating: 4.6,
        category: "นิยาย",
        isPromotion: false,
        isBestSeller: false
    },
    {
        id: 11,
        title: "Deep Work",
        description: "วิธีทำงานอย่างลึกซึ้งและเพิ่มผลผลิตในโลกที่เต็มไปด้วยสิ่งรบกวน",
        image: "https://via.placeholder.com/200x300?text=Deep+Work",
        price: 360,
        rating: 4.5,
        category: "พัฒนาตนเอง",
        isPromotion: true,
        isBestSeller: false
    },
    {
        id: 12,
        title: "The Origin of Species",
        description: "ทฤษฎีวิวัฒนาการและการคัดเลือกโดยธรรมชาติของดาร์วิน",
        image: "https://via.placeholder.com/200x300?text=Origin+Species",
        price: 390,
        rating: 4.4,
        category: "วิทยาศาสตร์",
        isPromotion: false,
        isBestSeller: false
    }
];

// ดึงหมวดหมู่ที่ไม่ซ้ำกัน
const categories = [...new Set(books.map(book => book.category))];
