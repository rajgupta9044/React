//WRITING REACT CODES HERE

const element1 =React.createElement("h1",{id:"first",className:"raj",style:{backgroundColor:"blue",fontSize:"20px",color:"red"}},"hello world");
const element2 =React.createElement("h2",{id:"first",className:"raj",style:{backgroundColor:"blue",fontSize:"20px",color:"red"}},"kaise ho");
//Now element1 and element 2 become children of div
const div1=React.createElement('div',{},[element1,element2]);

 

 
const roots =ReactDOM.createRoot(document.getElementById('root'));
// roots.render(element1);
// roots.render(element2);  
roots.render(div1);



//IF WE WANT TO WRITE HTML  LIKE CODE IN JAVASCRIPT WE USE JSX
//JSX WILL AUTOMATICALLY CONVERT IT INTO REACT 
{/* <div>
    <div>
        <h1>
            <p>Aur bhai kaise ho</p>
        </h1>
    </div>
</div> */}
