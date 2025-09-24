import RobotProfileImage from '../assets/robot.png'
import UserProfileImage from '../assets/profile-1.jpg'
import dayjs from 'dayjs'
import './ChatMessage.css'

export function ChatMessage({ message, sender }){
  console.log(UserProfileImage);
  const time = dayjs().valueOf();
  const formattedTime = dayjs(time).format('h:mm A');
        return (
          <div>
            {sender === "robot" && 
            (<div className="chat-robot-container"> <img src={RobotProfileImage} />  <p>{message}</p> <span className = 'time-of-message'>{formattedTime}</span>
            </div>)}

            {sender === "user" && 
            (<div className="chat-user-container">
              <span className = 'time-of-message'>{formattedTime}</span>
              <p>{message}</p>
            <img className = 'user-profile-image' src={UserProfileImage} />  
            </div>)}
          </div>
        );
      }