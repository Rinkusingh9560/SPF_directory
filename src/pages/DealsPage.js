import React from 'react'
import Header from '../components/header'
import Sidebar from '../components/sidebar'
import Deals from '../components/deals';
import DealsPurchase from '../components/deals_purchase';
import DealsFinance from '../components/deals_finance';
import { Handshake} from "lucide-react";

function DealsPage({type}) {
    return (
        <>
        <Header
            title="Deals"
          
            icon={<Handshake className="w-5 h-5" />}
        />
        <Sidebar />
        {type === "purchase" ? (
            <DealsPurchase />
        ) : type === "finance" ? (
            <DealsFinance />
        ) : (
            <Deals type={type}/>
        )}
        
        </>
        
    )
}

export default DealsPage;
