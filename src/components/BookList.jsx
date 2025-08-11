import React, { useState, useEffect } from 'react';
import styled from 'styled-components';

const BookListContainer = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 20px;
`;

const SearchSection = styled.div`
  display: flex;
  gap: 15px;
  margin-bottom: 30px;
  align-items: center;
  flex-wrap: wrap;
`;

const SearchInput = styled.input`
  padding: 10px 15px;
  border: 2px solid #e0e0e0;
  border-radius: 8px;
  font-size: 16px;
  flex: 1;
  min-width: 200px;
  
  &:focus {
    outline: none;
    border-color: #007bff;
  }
`;

const CategorySelect = styled.select`
  padding: 10px 15px;
  border: 2px solid #e0e0e0;
  border-radius: 8px;
  font-size: 16px;
  background-color: white;
  cursor: pointer;
  
  &:focus {
    outline: none;
    border-color: #007bff;
  }
`;

const AddButton = styled.button`
  padding: 10px 20px;
  background-color: #28a745;
  color: white;
  border: none;
  border-radius: 8px;
  font-size: 16px;
  cursor: pointer;
  transition: background-color 0.2s;
  
  &:hover {
    background-color: #218838;
  }
`;

const BooksGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 20px;
  margin-top: 20px;
`;

const BookCard = styled.div`
  border: 1px solid #e0e0e0;
  border-radius: 12px;
  padding: 20px;
  background-color: white;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  transition: transform 0.2s, box-shadow 0.2s;
  
  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  }
`;

const BookTitle = styled.h3`
  margin: 0 0 10px 0;
  color: #333;
  font-size: 18px;
`;

const BookAuthor = styled.p`
  margin: 0 0 8px 0;
  color: #666;
  font-size: 14px;
`;

const BookPrice = styled.p`
  margin: 0 0 8px 0;
  color: #007bff;
  font-weight: bold;
  font-size: 16px;
`;

const BookStock = styled.p`
  margin: 0 0 15px 0;
  color: ${props => props.stock > 0 ? '#28a745' : '#dc3545'};
  font-size: 14px;
  font-weight: ${props => props.stock > 0 ? 'normal' : 'bold'};
`;

const BookActions = styled.div`
  display: flex;
  gap: 10px;
`;

const ActionButton = styled.button`
  padding: 8px 12px;
  border: none;
  border-radius: 6px;
  font-size: 14px;
  cursor: pointer;
  transition: background-color 0.2s;
  
  &.edit {
    background-color: #ffc107;
    color: #212529;
    
    &:hover {
      background-color: #e0a800;
    }
  }
  
  &.delete {
    background-color: #dc3545;
    color: white;
    
    &:hover {
      background-color: #c82333;
    }
  }
  
  &.stock {
    background-color: #17a2b8;
    color: white;
    
    &:hover {
      background-color: #138496;
    }
  }
`;

const StatsSection = styled.div`
  background-color: #f8f9fa;
  border-radius: 12px;
  padding: 20px;
  margin-bottom: 30px;
`;

const StatsTitle = styled.h2`
  margin: 0 0 15px 0;
  color: #333;
  font-size: 20px;
`;

const StatsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 15px;
`;

const StatCard = styled.div`
  background-color: white;
  padding: 15px;
  border-radius: 8px;
  border-left: 4px solid #007bff;
`;

const StatLabel = styled.div`
  font-size: 14px;
  color: #666;
  margin-bottom: 5px;
`;

const StatValue = styled.div`
  font-size: 18px;
  font-weight: bold;
  color: #333;
`;

const BookList = ({ onEditBook, onAddBook }) => {
  const [books, setBooks] = useState([]);
  const [stats, setStats] = useState({});
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [loading, setLoading] = useState(true);

  const fetchBooks = async () => {
    try {
      let url = '/api/books';
      const params = new URLSearchParams();
      
      if (searchTerm) params.append('search', searchTerm);
      if (selectedCategory) params.append('category', selectedCategory);
      
      if (params.toString()) {
        url += `?${params.toString()}`;
      }
      
      const response = await fetch(url);
      const result = await response.json();
      
      if (result.code === 200) {
        setBooks(result.data);
      }
    } catch (error) {
      console.error('Error fetching books:', error);
    }
  };

  const fetchStats = async () => {
    try {
      const response = await fetch('/api/books/stats/categories');
      const result = await response.json();
      
      if (result.code === 200) {
        setStats(result.data);
      }
    } catch (error) {
      console.error('Error fetching stats:', error);
    }
  };

  const deleteBook = async (id) => {
    if (!window.confirm('정말로 이 책을 삭제하시겠습니까?')) {
      return;
    }
    
    try {
      const response = await fetch(`/api/books/${id}`, {
        method: 'DELETE'
      });
      const result = await response.json();
      
      if (result.code === 200) {
        alert('책이 삭제되었습니다.');
        fetchBooks();
        fetchStats();
      }
    } catch (error) {
      console.error('Error deleting book:', error);
      alert('삭제 중 오류가 발생했습니다.');
    }
  };

  const updateStock = async (id, currentStock) => {
    const newStock = prompt('새로운 재고 수량을 입력하세요:', currentStock);
    
    if (newStock === null || newStock === '') return;
    
    const stockNumber = parseInt(newStock);
    if (isNaN(stockNumber) || stockNumber < 0) {
      alert('유효한 숫자를 입력해주세요.');
      return;
    }
    
    try {
      const response = await fetch(`/api/books/${id}/stock`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ stock: stockNumber })
      });
      const result = await response.json();
      
      if (result.code === 200) {
        alert('재고가 업데이트되었습니다.');
        fetchBooks();
        fetchStats();
      }
    } catch (error) {
      console.error('Error updating stock:', error);
      alert('재고 업데이트 중 오류가 발생했습니다.');
    }
  };

  useEffect(() => {
    fetchBooks();
    fetchStats();
    setLoading(false);
  }, []);

  useEffect(() => {
    fetchBooks();
  }, [searchTerm, selectedCategory]);

  if (loading) {
    return <div>로딩 중...</div>;
  }

  const categories = [...new Set(books.map(book => book.category))];

  return (
    <BookListContainer>
      <StatsSection>
        <StatsTitle>📊 카테고리별 통계</StatsTitle>
        <StatsGrid>
          {Object.entries(stats).map(([category, data]) => (
            <StatCard key={category}>
              <StatLabel>{category}</StatLabel>
              <StatValue>
                {data.count}권 | 평균 {data.avgPrice.toLocaleString()}원
              </StatValue>
            </StatCard>
          ))}
        </StatsGrid>
      </StatsSection>

      <SearchSection>
        <SearchInput
          type="text"
          placeholder="책 제목이나 저자로 검색..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <CategorySelect
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
        >
          <option value="">모든 카테고리</option>
          {categories.map(category => (
            <option key={category} value={category}>{category}</option>
          ))}
        </CategorySelect>
        <AddButton onClick={onAddBook}>
          📚 새 책 추가
        </AddButton>
      </SearchSection>

      <BooksGrid>
        {books.map(book => (
          <BookCard key={book.id}>
            <BookTitle>{book.title}</BookTitle>
            <BookAuthor>저자: {book.author}</BookAuthor>
            <BookPrice>가격: {book.price.toLocaleString()}원</BookPrice>
            <BookStock stock={book.stock}>
              재고: {book.stock}권 {book.stock === 0 && '(품절)'}
            </BookStock>
            <BookActions>
              <ActionButton 
                className="edit" 
                onClick={() => onEditBook(book)}
              >
                수정
              </ActionButton>
              <ActionButton 
                className="stock" 
                onClick={() => updateStock(book.id, book.stock)}
              >
                재고관리
              </ActionButton>
              <ActionButton 
                className="delete" 
                onClick={() => deleteBook(book.id)}
              >
                삭제
              </ActionButton>
            </BookActions>
          </BookCard>
        ))}
      </BooksGrid>
      
      {books.length === 0 && (
        <div style={{ textAlign: 'center', padding: '40px', color: '#666' }}>
          검색 결과가 없습니다.
        </div>
      )}
    </BookListContainer>
  );
};

export default BookList; 