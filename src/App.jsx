import Header from "./component/header";
import Footer from "./component/footer";
import News from "./component/news";
import './App.css'

function App(){
  return (
    <div>
        <Header/>
        <News/>
    <Footer/>

    <h1 className="text-4xl text-blue-500 font-bold">
Tailwind Working 
</h1>

    </div>
    
  )
}


export default App;