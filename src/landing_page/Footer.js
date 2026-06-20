import React from 'react';
function Footer() {
    return (
        <footer style={{backgroundColor: "rgb(250,250,250)", textDecoration: "none"}}>
            <div className="container border-top mt-5">
                <div className="row mt-5">
                    <div className="col">
                        <img src="media/images/logo.svg" style={{width:"50%"}} alt="logo"/>
                        <br/>
                        <p>&copy; 2010 - 2024, Not Zerodha Broking Ltd. All rights reserved.</p>
                    </div>
                    <div className="col">
                        <p>Company</p>
                        <a href="#">About</a>
                        <br/>
                        <a href="#">Products</a>
                        <br/>
                        <a href="#">Pricing</a>
                        <br/>
                        <a href="#">Referral programme</a>
                        <br/>
                        <a href="#">Careers</a>
                        <br/>
                        <a href="#">Zerodha.tech</a>
                        <br/>
                        <a href="#">Press & media</a>
                        <br/>
                        <a href="#">Zerodha cares (CSR)</a>
                        <br/>
            
                    </div>
                    <div className="col">
                        <p>Support</p>
                        <a href="#">Contact</a>
                        <br/>
                        <a href="#">Support portal</a>
                        <br/>
                        <a href="#">Z-Connect blog</a><br/>
                        <a href="#">List of charges</a><br/>
                        <a href="#">Downloads & resources</a>
                        <br/>
                    </div>
                    <div className="col">
                        <p>Account</p>
                        <a href="#">Open an account</a>
                        <br/>
                        <a href="#">Fund transfer</a>
                        <br/>
                        <a href="#">60 day challenge</a><br/>
                        
                    </div>


                    
                </div>   
                <div className="row mt-5">
                    <p>Zerodha Broking Ltd.: Member of NSE, BSE, MCX & MSEI – SEBI Registration no.: INZ000031633 CDSL/NSDL: Depository services through Zerodha Broking Ltd. – SEBI Registration no.: IN-DP-431-2019 Registered Address: Zerodha Broking Ltd., #153/154, 4th Cross, Dollars Colony, Opp. Clarence Public School, J.P Nagar 4th Phase, Bengaluru - 560078, Karnataka, India. For any complaints pertaining to securities broking please write to complaints@zerodha.com, for DP related to dp@zerodha.com. Please ensure you carefully read the Risk Disclosure Document as prescribed by SEBI | ICF</p>

                    <p>Procedure to file a complaint on SEBI SCORES: Register on SCORES portal. Mandatory details for filing complaints on SCORES: Name, PAN, Address, Mobile Number, E-mail ID. Benefits: Effective Communication, Speedy redressal of the grievances</p>

                    <p>Investments in securities market are subject to market risks; read all the related documents carefully before investing.</p>

                    <p>"Prevent unauthorised transactions in your account. Update your mobile numbers/email IDs with your stock brokers/depository participants. Receive information of your transactions directly from Exchange/Depositories on your mobile/email at the end of the day. Issued in the interest of investors. KYC is one time exercise while dealing in securities markets - once KYC is done through a SEBI registered intermediary (broker, DP, Mutual Fund etc.), you need not undergo the same process again when you approach another intermediary." Dear Investor, if you are subscribing to an IPO, there is no need to issue a cheque. Please write the Bank account number and sign the IPO application form to authorize your bank to make payment in case of allotment. In case of non allotment the funds will remain in your bank account. As a business we don't give stock tips, and have not authorized anyone to trade on behalf of others. If you find anyone claiming to be part of Zerodha and offering such services, please create a ticket here.</p>

                </div>
                
            </div>

            <div className="d-flex justify-content-center flex-wrap gap-4 mt-4" >
                <a style={{color: "gray"}} href="#">NSE</a>
                <a style={{color: "gray"}} href="#">BSE</a>
                <a style={{color: "gray"}} href="#">MCX</a>
                <a style={{color: "gray"}} href="#">MSEI</a>
                <a style={{color: "gray"}} href="#">Terms & conditions</a>
                <a style={{color: "gray"}} href="#">Policies & procedures</a>
                <a style={{color: "gray"}} href="#">Privacy policy</a>
                <a style={{color: "gray"}} href="#">Disclosure</a>
                <a style={{color: "gray"}} href="#">For investor's attention</a>
                <a style={{color: "gray"}} href="#">Investor charter</a>
                <a style={{color: "gray"}} href="#">Sitemap</a>
            </div>

        </footer>
    );
}

export default Footer;