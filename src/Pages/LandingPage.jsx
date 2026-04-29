import React from 'react'
import "../Styles/LandingPage.css"
// import "../Styles/LandingPage.css";

const LandingPage = () => {
  return (
 <div className='bank_app_page'>
    <div className="bank_app_page_section">

        <header className="bank_app_page_header">
            <div className="logo">The Curve Bank</div>

            <div className="user_section">
                <span>Faith Titi</span>
                <button>Logout</button>
            </div>
        </header>

        <div className="body_section">

    
            <div className='body_section_transfer'>
                <div className="transfer_not_close_to_the_edge">

                    <h2>Transfer Funds</h2>

                    <div className="form_group">
                        <label>From Account</label>
                        <select>
                            <option>Personal Checking (...1234)</option>
                        </select>
                    </div>

                    <div className="form_group">
                        <label>Recipient Full Name</label>
                        <input placeholder="E.g., Jane Smith" />
                    </div>

                    <div className="form_group">
                        <label>Recipient Account Number</label>
                        <input placeholder="E.g., 987654321" />
                    </div>

                    <div className="form_group">
                        <label>Amount</label>
                        <input placeholder="₦ 0.00" />
                    </div>

                    <div className="form_group">
                        <label>Memo (Optional)</label>
                        <textarea placeholder="Rent, dinner, etc." />
                    </div>

                    <button className="send_btn">Send Transfer</button>

                </div>
            </div>

    
            <div className='body_section_total'>

                <div className="body_section_total_transaction">
                    <h3>Total Available Balance</h3>
                    <h1>₦12,450.80</h1>
                    <p>Across 2 accounts</p>
                </div>

                <div className="body_section_total_history">
                    <h3>Transaction History</h3>

                    <div className="history_item">
                        <span>Debit</span>
                        <span>-₦3,200.00</span>
                    </div>

                    <div className="history_item">
                        <span>Credit</span>
                        <span>+₦9,250.80</span>
                    </div>

                </div>

            </div>

        </div>

    </div>
 </div>
)
}

export default LandingPage
