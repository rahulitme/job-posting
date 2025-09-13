 
  export const EventPropagation = () => {
    
    const parentEvent = () => {
        console.log("this is parent event");
    };
    const childEvent = () => {
        console.log("this is parent event");
    };
    const grandechildEvent = (event) => {
        console.log(event);
        console.log("this is grandechild event");
    };

    return(
        <>
            <div className="gi div" onClick={parentEvent}>
            </div>
            <div
                 className="g-div"  onClick={childEvent}>
            </div>
            <div>
                <button  className="c-div" onClick={ grandechildEvent}> grandechildEvent</button>
            </div>
        </>
    )


}