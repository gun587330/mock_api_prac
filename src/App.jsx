import React, { useState } from 'react';
import styled from 'styled-components';
import BookList from './components/BookList';
import BookForm from './components/BookForm';
import './App.css';

const AppContainer = styled.div`
  min-height: 100vh;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
`;

const Header = styled.header`
  background-color: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(10px);
  padding: 20px 0;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
`;

const HeaderContent = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

const Logo = styled.h1`
  margin: 0;
  color: #333;
  font-size: 28px;
  font-weight: bold;
  
  span {
    color: #007bff;
  }
`;

const Subtitle = styled.p`
  margin: 5px 0 0 0;
  color: #666;
  font-size: 14px;
`;

const MainContent = styled.main`
  padding: 40px 0;
`;

const InfoCard = styled.div`
  background-color: rgba(255, 255, 255, 0.95);
  border-radius: 12px;
  padding: 20px;
  margin: 0 auto 30px auto;
  max-width: 1200px;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
`;

const InfoTitle = styled.h2`
  margin: 0 0 15px 0;
  color: #333;
  font-size: 20px;
  display: flex;
  align-items: center;
  gap: 10px;
`;

const InfoList = styled.ul`
  margin: 0;
  padding-left: 20px;
  color: #555;
  line-height: 1.6;
`;

const InfoItem = styled.li`
  margin-bottom: 8px;
`;

function App() {
  const [showForm, setShowForm] = useState(false);
  const [editingBook, setEditingBook] = useState(null);

  const handleAddBook = () => {
    setEditingBook(null);
    setShowForm(true);
  };

  const handleEditBook = (book) => {
    setEditingBook(book);
    setShowForm(true);
  };

  const handleSaveBook = () => {
    setShowForm(false);
    setEditingBook(null);
    // BookList 컴포넌트가 자동으로 새로고침됩니다
  };

  const handleCancelForm = () => {
    setShowForm(false);
    setEditingBook(null);
  };

  return (
    <AppContainer>
      <Header>
        <HeaderContent>
          <div>
            <Logo>
              📚 <span>온라인 서점</span> 관리 시스템
            </Logo>
            <Subtitle>Mock API를 활용한 실습 프로젝트</Subtitle>
          </div>
        </HeaderContent>
      </Header>

      <MainContent>
        <InfoCard>
          <InfoTitle>🚀 Mock API 실습 가이드</InfoTitle>
          <InfoList>
            <InfoItem>
              <strong>GET /api/books</strong> - 전체 책 목록 조회 (검색, 필터링 지원)
            </InfoItem>
            <InfoItem>
              <strong>GET /api/books/:id</strong> - 특정 책 상세 조회
            </InfoItem>
            <InfoItem>
              <strong>POST /api/books</strong> - 새 책 추가
            </InfoItem>
            <InfoItem>
              <strong>PUT /api/books/:id</strong> - 책 정보 수정
            </InfoItem>
            <InfoItem>
              <strong>DELETE /api/books/:id</strong> - 책 삭제
            </InfoItem>
            <InfoItem>
              <strong>PATCH /api/books/:id/stock</strong> - 재고 수량 업데이트
            </InfoItem>
            <InfoItem>
              <strong>GET /api/books/stats/categories</strong> - 카테고리별 통계
            </InfoItem>
          </InfoList>
        </InfoCard>

        <BookList 
          onAddBook={handleAddBook}
          onEditBook={handleEditBook}
        />

        {showForm && (
          <BookForm
            book={editingBook}
            onSave={handleSaveBook}
            onCancel={handleCancelForm}
          />
        )}
      </MainContent>
    </AppContainer>
  );
}

export default App;
