import React from 'react'
import { Wallet } from 'lucide-react'
import { useState } from 'react'
import { allStyles } from '../styles/style'

function NavigationBar({currentPage, onPageChange}) {

  return (
    <>
        <nav style={allStyles.nav}>
            <div style={allStyles.navInner}>
                <div style={allStyles.logo} onClick={() => onPageChange("dashboard")}>
                    <Wallet size={32} color='white'/>
                    <span style={allStyles.logoText}>CoinJiggle</span>
                </div>
                <div style={allStyles.navButtons}>
                    <button 
                    onClick={() => onPageChange("dashboard")}
                    style={{
                        ...allStyles.navButton,
                        ...(currentPage === "dashboard" ? allStyles.navButtonActive : allStyles.navButtonInactive)
                    }}
                    onMouseEnter={(e) =>{
                        if (currentPage != "dashboard"){
                            e.target.style.background = "#334155"
                        }
                    }}
                    onMouseLeave={(e) =>{
                        if (currentPage !== "dashboard"){
                            e.target.style.background = "transparent"
                        }
                    }}
                    >
                        Dashboard
                    </button>
                    <button
                    onClick={() => onPageChange("portfolio")}
                    style={{
                        ...allStyles.navButton,
                        ...(currentPage === "portfolio" ? allStyles.navButtonActive : allStyles.navButtonInactive)
                    }}
                    onMouseEnter={(e) =>{
                        if (currentPage != "portfolio"){
                            e.target.style.background = "#334155"
                        }
                    }}
                    onMouseLeave={(e) =>{
                        if (currentPage !== "portfolio"){
                            e.target.style.background = "transparent"
                        }
                    }}
                    >
                        Portfolio
                    </button>
                </div>
            </div>
        </nav>
    </>
  )
}

export default NavigationBar