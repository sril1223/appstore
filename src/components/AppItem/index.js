// Write your code here
import './index.css'

const AppItem = props => {
  const {information} = props
  const {appName, imageUrl, category} = information
  return (
    <li className="main">
      <img src={imageUrl} alt={appName} className="app" value={category} />
      <p className="paara" value={category}>
        {appName}
      </p>
    </li>
  )
}
export default AppItem
