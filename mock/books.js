let booksData = [
    {
        id: 1,
        title: 'React 완전 가이드',
        author: '김리액트',
        price: 35000,
        category: '프로그래밍',
        stock: 15,
        publishedDate: '2024-01-15',
        isbn: '978-1234567890'
    },
    {
        id: 2,
        title: 'JavaScript 핵심 개념',
        author: '박자바스크립트',
        price: 28000,
        category: '프로그래밍',
        stock: 8,
        publishedDate: '2023-12-20',
        isbn: '978-0987654321'
    },
    {
        id: 3,
        title: 'CSS 마스터하기',
        author: '이씨에스에스',
        price: 22000,
        category: '웹디자인',
        stock: 12,
        publishedDate: '2024-02-10',
        isbn: '978-1122334455'
    },
    {
        id: 4,
        title: 'Node.js 백엔드 개발',
        author: '최노드',
        price: 32000,
        category: '프로그래밍',
        stock: 5,
        publishedDate: '2024-01-30',
        isbn: '978-5566778899'
    }
];

let currentId = 4;

export default [
    // 전체 책 목록 조회
    {
        url: '/api/books',
        method: 'get',
        response: ({ query }) => {
            const { category, search } = query;
            let filteredBooks = [...booksData];
            
            // 카테고리 필터링
            if (category) {
                filteredBooks = filteredBooks.filter(book => book.category === category);
            }
            
            // 검색 필터링
            if (search) {
                filteredBooks = filteredBooks.filter(book => 
                    book.title.toLowerCase().includes(search.toLowerCase()) ||
                    book.author.toLowerCase().includes(search.toLowerCase())
                );
            }
            
            return {
                code: 200,
                message: 'success',
                data: filteredBooks,
                total: filteredBooks.length
            }
        }
    },

    // 특정 책 조회
    {
        url: '/api/books/:id',
        method: 'get',
        response: ({ params }) => {
            const book = booksData.find(b => b.id === Number(params.id));
            
            if (!book) {
                return {
                    code: 404,
                    message: 'Book not found',
                    data: null
                }
            }
            
            return {
                code: 200,
                message: 'success',
                data: book
            }
        }
    },

    // 새 책 추가
    {
        url: '/api/books',
        method: 'post',
        response: ({ body }) => {
            currentId += 1;
            const newBook = {
                id: currentId,
                ...body,
                publishedDate: body.publishedDate || new Date().toISOString().split('T')[0]
            };
            
            booksData.push(newBook);
            
            return {
                code: 201,
                message: 'Book created successfully',
                data: newBook
            }
        }
    },

    // 책 정보 수정
    {
        url: '/api/books/:id',
        method: 'put',
        response: ({ params, body }) => {
            const bookIndex = booksData.findIndex(b => b.id === Number(params.id));
            
            if (bookIndex === -1) {
                return {
                    code: 404,
                    message: 'Book not found',
                    data: null
                }
            }
            
            booksData[bookIndex] = {
                ...booksData[bookIndex],
                ...body
            };
            
            return {
                code: 200,
                message: 'Book updated successfully',
                data: booksData[bookIndex]
            }
        }
    },

    // 책 삭제
    {
        url: '/api/books/:id',
        method: 'delete',
        response: ({ params }) => {
            const bookIndex = booksData.findIndex(b => b.id === Number(params.id));
            
            if (bookIndex === -1) {
                return {
                    code: 404,
                    message: 'Book not found',
                    data: null
                }
            }
            
            const deletedBook = booksData.splice(bookIndex, 1)[0];
            
            return {
                code: 200,
                message: 'Book deleted successfully',
                data: deletedBook
            }
        }
    },

    // 재고 수량 업데이트
    {
        url: '/api/books/:id/stock',
        method: 'patch',
        response: ({ params, body }) => {
            const book = booksData.find(b => b.id === Number(params.id));
            
            if (!book) {
                return {
                    code: 404,
                    message: 'Book not found',
                    data: null
                }
            }
            
            book.stock = body.stock;
            
            return {
                code: 200,
                message: 'Stock updated successfully',
                data: book
            }
        }
    },

    // 카테고리별 통계
    {
        url: '/api/books/stats/categories',
        method: 'get',
        response: () => {
            const stats = booksData.reduce((acc, book) => {
                if (!acc[book.category]) {
                    acc[book.category] = {
                        count: 0,
                        totalValue: 0,
                        avgPrice: 0
                    };
                }
                acc[book.category].count += 1;
                acc[book.category].totalValue += book.price * book.stock;
                return acc;
            }, {});
            
            // 평균 가격 계산
            Object.keys(stats).forEach(category => {
                const booksInCategory = booksData.filter(book => book.category === category);
                const totalPrice = booksInCategory.reduce((sum, book) => sum + book.price, 0);
                stats[category].avgPrice = Math.round(totalPrice / booksInCategory.length);
            });
            
            return {
                code: 200,
                message: 'success',
                data: stats
            }
        }
    }
]; 