import Sidebar from './Sidebar'
import Feed from './Feed'
import Suggestions from './Suggestions'
import Empty from './Empty'

function App() {
  return(
    <div className="d-flex vh-100">
      <div className="sw"><Sidebar/></div>
      <div className="ew"><Empty/></div>
      <div className="fw"><Feed/></div>
      <div className="ew"><Empty/></div>
      <div className="mw"><Suggestions/></div>
    </div>
  )
}

export default App
