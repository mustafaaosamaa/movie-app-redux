import React from 'react';
import { useNavigate } from 'react-router-dom';

const Cardself = ({movie}) => {
    const navigate = useNavigate();
    return (
        <div style={styles.card}>
            <h1>{movie.original_title}</h1> 
            <h3>{movie.release_date}</h3> 
            <h3>{movie.vote_average}</h3> 

            <button style={styles.button} onClick={()=>{navigate(`/movies/${movie.id}`)} }>Show Movie Details</button>         
        </div>
    );
}

const styles = {
  card: {
    border: "1px solid #ccc",
    padding: "15px",
    width: "200px",
    borderRadius: "8px"
  },

  button: {
    background: 'lightGrey'
  }
};

export default Cardself;
