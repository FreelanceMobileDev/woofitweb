'use client';
import { ArchivedIcon,  FilterIcon, SearchIcon } from '../../../public';
import { getClinent } from '../../api/helper';
import ClientsData from '../_components/ClientsData';
import GroupData from '../_components/GroupData';
import styles from '../_components/Login.module.css';
import React, { useState } from 'react';
import Header from '../_components/HeaderDashborad'
import Sidebar from '../_components/SidebarDashborad'
// import styles from './Woofit.module.css'
function page({}) {
  const [activeTab, setActiveTab] = useState('Clients');

  const handleTabClick = (tab) => {
    setActiveTab(tab);
  };
  return (
    <>
    <div className={styles.layout}>
      {/* <Sidebar setSelectedItem={setSelectedItem}/> */}
      <div className={styles.mainContent}>
        <Header />
        <div className={styles.content}>
          {/* {children} */}
        </div>
      </div>
    </div>
    
    <div className={styles.DashboardContent} style={{  paddingTop: 10, flexDirection: 'column' }}>
    <div style={{padding: 20,}}>
    <div className={styles.clientsHeaderdiv}>
      <div className={styles.clientstxtt}>Clients</div>
      <div style={{display:'flex',alignItems:'center'}}>
      <ArchivedIcon />
      {/* <div className={styles.Archived_Clients} onClick={()=>{setSelectedItem('ArchivedClients')}}>Archived Clients</div> */}
      <div className={styles.Add_Client}>Add a Client</div>
      </div>
    </div>
    <div className={styles.Groups_Clients} >
      <div style={{display:'flex',}}>
      <div 
       className={activeTab === 'Clients' ? styles.clientsButton : styles.groups_Button}
       onClick={() => handleTabClick('Clients')}
      >
        Clients
      </div>
      <div 
        className={activeTab === 'Groups' ? styles.clientsButton : styles.groups_Button}
        onClick={() => handleTabClick('Groups')}
      >
        Groups
      </div>
      </div>
      <div style={{display:'flex'}}>
      <SearchIcon/>
      <div style={{width:40}}/>
      <FilterIcon/>
      </div>
    </div>
    </div>
    {/* {activeTab === 'Clients' && <ClientsData  setSelectedItem={setSelectedItem}/>} */}
    {activeTab === 'Groups' && <GroupData />}
  </div>
  </>
  )
}

export default page