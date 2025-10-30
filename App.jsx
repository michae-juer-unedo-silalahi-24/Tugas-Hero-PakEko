// function Welcome(props) {    //componen child
//   return (
//     <>
//     <h3>welcome  {props.name} {props.age} </h3>
//     </>
//   )
// }



// import kagura from './assets/images/kagura.jpeg'
// import lunox from './assets/images/lunox.jpeg'
// import miya from './assets/images/miya.jpeg'


// function App() {   //componen perent
//   const GambarHero = [kagura, miya, lunox]
//   return (

//     <>
//      <Gambar listGambar={GambarHero} />
//     </>
//   )
// }

// function Gambar (props) {
//   return (
//     <>
//     {props.listGambar.map((item, index) => (
//         <img key={index} src={item} style={{ width: '100px', margin: '5px' }} />
//       ))}
//     </>
//   )
// }


// export default App;




// function App () {
//   const Users = ['icha','azizah','balqis','fanny','putri','rosel','anggun','widya']
//   return (
//     <>
//     <h1 className="text-danger">Belajar Lopping</h1>
//     <h3>daftar nama siswaa perempuan XI PPLG</h3>

//     <ul>
//       {Users.map((user, index) => (
//         <li key={index}>{user}</li>
//       ))}
//     </ul>
//     </>
//   )
// }

// export default App




// function App () {
//   const products = [
//     { id: 1, name: 'laptop', price: '1000000'},
//     { id: 2, name: 'mouse', price: '100000'},
//     { id: 3, name: 'keyboard', price: '200000'}
//   ]
//   return (
//     <>
//     <h1 className="text-danger">Belajar Lopping</h1>
//     <h3>daftar nama siswaa perempuan XI PPLG</h3>

//     <table className="table border">
//       <thead>

//         <tr className="bg-dark text-light">
//         <td>No</td>
//         <td>Name</td>
//         <td>Price</td>
//       </tr>
//       </thead>

//       <tbody>
//         {products.map(product => (
//         <tr key={product.id}>
//         <td>{product.id}</td>
//         <td>{product.name}</td>
//         <td>{product.price}</td>
//         </tr>
//         ))}
//       </tbody>
//     </table>
//     </>
//   )
// }

// export default App






import kagura from './assets/images/kagura.jpeg'
import lunox from './assets/images/lunox.jpeg'
import miya from './assets/images/miya.jpeg'
import fanny from './assets/images/fanny.jpeg'
import dyrot from './assets/images/dyrot.jpeg'
import chou from './assets/images/chou.jpeg'


function App () {
  const Heroes = [
    { id: 1, name: 'Kagura', image: kagura },
    { id: 1, name: 'lunox', image: lunox },
    { id: 1, name: 'miya', image: miya },
    { id: 1, name: 'fanny', image: fanny },
    { id: 1, name: 'dyrot', image: dyrot },
    { id: 1, name: 'chou', image: chou }
  ]
  return (
    <div className="bg-dark min-vh-100 d-flex justify-content-center align-items-center">
      <div className="container text-center">
        <div className="row g-4">
          {Heroes.map(hero => (
            <div key={hero.id} className="col-12 col-sm-6 col-md-4">
              <div className="card bg-dark border-white text-white">
                <img
                  src={hero.image}
                  alt={hero.name}
                  className="card-img-top border-5 border-white"
                  style={{ borderRadius: '10px', height: '200px', objectFit: 'cover'}}
                />
                <div className="card-body">
                  <h5 className="card-title">{hero.name}</h5>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}


export default App