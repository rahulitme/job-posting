

const Seriescard = (data) => {
    const{name,id,description,cast,genre,img_url,watch_url} = data;
    return (
        <ul>
         
                    <img
                        src={img_url}
                        width="400"
                        height="200"
                        alt="Beautiful landscape"
                    />
                    <div>
                        <h1>{name}</h1>
                        <h2>{id}</h2>
                        <h3>{description}</h3>
                        <h4>{cast}</h4>
                        <h5>{genre}</h5>
                        <h6>
                            <a
                                href={watch_url}
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                <button>Watch Now</button>
                            </a>
                            
                        </h6>
                    </div>
           
        </ul>
    );
}
export default Seriescard;