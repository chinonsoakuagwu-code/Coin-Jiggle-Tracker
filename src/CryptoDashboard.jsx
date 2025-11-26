import React, { useState } from 'react'
import { allStyles } from './styles/style'
import NavigationBar from './components/NavigationBar'
import MainContent from './components/MainCards'
import { holdings } from './data/crypto data'
import PortfolioComponent from './components/PortfolioComponent'

function CryptoDashboard() {
  const [currentPage, setCurrentPage] = useState("dashboard");
  const [myHoldings, setMyHoldings] = useState("holdings");

  const handleDelete = (id) =>{
    if (window.confirm("Do you want to delete this holding?")){
      setMyHoldings(myHoldings.filter(h => h.id !== id))
    }
  }
  
  const handleEdit = (id) =>{
    alert(`Edit functionality will be implemented in the next component. Editing ID: ${id}`);
  }
  return (
    <div style={allStyles.container}>
        <NavigationBar currentPage={currentPage} onPageChange={setCurrentPage}/>
        <main style={allStyles.main}>
          {
            currentPage === "dashboard" && (
              <MainContent onNavigate={setCurrentPage}/>
            )
          }

          {
            currentPage === "portfolio" && (
              <PortfolioComponent onDelete={handleDelete} onEdit={handleEdit} />
            )
          }
        </main>
        
    </div>
    
  )
}

export default CryptoDashboard

