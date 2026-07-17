import React from 'react';

function NotFound() {
    return(
        <div className='container p-5 mb-5'>
            <div className='row text-center' >
                <h1>404 not found</h1>
                <p>
                   <b>sorry, the page you are looking for doesn't exist</b> 
                </p>
                
                <a className='active' href="/">
                 <h3>Go to Home Page</h3>
                </a>
               
            </div>
        </div>
    );
}

export default NotFound;