import RobotProfileImage from '../assets/robot.png'
import UserProfileImage from '../assets/user.png'
import './ChatMessage.css'

export function ChatMessage({message, sender}){
  return (
    <div className= {sender === 'user' ? 'user-message' : 'robot-message'}>
      {sender === 'robot' && (
        <img src={RobotProfileImage} alt="Chat Image" width="50"/>
      )}
      <div className="message-text">
        {message}
      </div>
      {sender === 'user' && (
        <img src={UserProfileImage} alt="Chat Image" width="50"/>
      )}
    </div>
  );
}