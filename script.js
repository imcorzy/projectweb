 const books = [
            {
                id: 1,
                title: "ชีวิตของ Steve Jobs",
                description: "เรื่องราวชีวิตและการสร้างสรรค์ของสตีฟ จ็อบส์ ผู้ก่อตั้ง Apple",
                image: "https://summaread.net/wp-content/uploads/2022/09/76E510D7-24E8-4D83-923A-D7194E16C3AD-768x768.jpg",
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
                image: "https://tse3.mm.bing.net/th/id/OIP.11RxFwNfYXNOUMxEKKfo8QHaHa?rs=1&pid=ImgDetMain&o=7&rm=3",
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
                image: "https://cdn.waterstones.com/bookjackets/large/9781/7868/9781786892737.jpg",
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
                image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTAvdHkaP2BYUPtwFbXskI7jZV75OtB3YVnzQ&s",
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
                image: "https://www.asiabooks.com/media/catalog/product/cache/a5ac216be58c0cbce1cb04612ece96dc/9/7/9781667209609.jpg",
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
                image: "https://down-th.img.susercontent.com/file/th-11134201-7r98x-lvmn2y9x9n186e_tn.webp",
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
                image: "https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1650033243i/41733839.jpg",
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
                image: "https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1506026635i/35133922.jpg",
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
                image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTQ34Ja918Eu7lTJXYzxkomC4M3unhIfdFUgA&s",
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
                image: "https://storage.naiin.com/system/application/bookstore/resource/product/202303/574901/1000259687_front_XXL.jpg",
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
                image: "https://gyaanstore.com/cdn/shop/files/45_2e2a7539-497a-45e2-9eed-f8d248340b91.png?v=1757578380",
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
                image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTK9XMF3LuTItPe6-qCzmlZlL-TpTxd1HxieA&s",
                price: 390,
                rating: 4.4,
                category: "วิทยาศาสตร์",
                isPromotion: false,
                isBestSeller: false
            }
        ];

        // ดึงหมวดหมู่ที่ไม่ซ้ำกัน
        const categories = [...new Set(books.map(book => book.category))];

        // สร้างปุ่มกรองหมวดหมู่
        function createFilterButtons() {
            const filtersDiv = document.getElementById('filters');
            categories.forEach(category => {
                const btn = document.createElement('button');
                btn.className = 'filter-btn';
                btn.textContent = category;
                btn.dataset.category = category;
                filtersDiv.appendChild(btn);
            });
        }

        // แสดงหนังสือ
        function displayBooks(booksToShow) {
            const grid = document.getElementById('booksGrid');
            grid.innerHTML = '';

            booksToShow.forEach(book => {
                const stars = '★'.repeat(Math.floor(book.rating)) + 
                             (book.rating % 1 >= 0.5 ? '⭐' : '');

                const card = document.createElement('div');
                card.className = 'book-card';
                card.innerHTML = `
                    ${book.isPromotion ? '<div class="badge promotion">โปรโมชั่น</div>' : ''}
                    ${book.isBestSeller ? '<div class="badge bestseller">ขายดี</div>' : ''}
                    <div class="book-image">
                        <img src="${book.image}" alt="${book.title}" style="width:100%;height:100%;object-fit:cover;">
                    </div>
                    <div class="book-info">
                        <h3 class="book-title">${book.title}</h3>
                        <span class="book-category">${book.category}</span>
                        <p class="book-description">${book.description}</p>
                        <div class="book-footer">
                            <div class="book-price">฿${book.price}</div>
                            <div class="book-rating">
                                <span class="star">${stars}</span>
                                <span>${book.rating}</span>
                            </div>
                        </div>
                    </div>
                `;
                grid.appendChild(card);
            });
        }

        // ตั้งค่าการกรอง
        function setupFilters() {
            const filterButtons = document.querySelectorAll('.filter-btn');
            filterButtons.forEach(btn => {
                btn.addEventListener('click', () => {
                    filterButtons.forEach(b => b.classList.remove('active'));
                    btn.classList.add('active');

                    const category = btn.dataset.category;
                    const filtered = category === 'all' 
                        ? books 
                        : books.filter(book => book.category === category);
                    displayBooks(filtered);
                });
            });
        }

        // เริ่มต้น
        createFilterButtons();
        displayBooks(books);
        setupFilters();