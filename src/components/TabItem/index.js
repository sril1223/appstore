// Write your code here
import './index.css'

const TabItem = props => {
  const {details, tabitemid} = props
  const {tabId, displayText} = details
  const clickonitem = () => {
    tabitemid(tabId)
  }
  return (
    <li className="li-con">
      <button className="para" onClick={clickonitem} type="button">
        {displayText}
      </button>
    </li>
  )
}
export default TabItem
