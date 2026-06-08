import {useState, createContext} from 'react';
export AppContext = createContext(null);
export const AppProvider = ({children}) => {
    const [currentState, setCurrentState] = useState({username: "", loggedIn: false});
    const [ContantList, setContantList] = useState([
        {id: 1, name: "Leanne Graham", email: "leanne@april.biz", phone: "1-770-736-8031"},
        {id: 2, name: "Ervin Howell", email: "shanna@melissa.tv", phone: "010-692-6593"},
    ]);
    const loggedIn = (u, p) => {
        if (u === "admin" && p === "admin") {
            setCurrentState({username: "", loggedIn: true});
            return true;
        }
        return false;
    }
    const logout = () => {
        setCurrentState({username: "", loggedIn: false});
        setCurrentState({username: "", loggedIn: false});
    }
    const addContant = (newc) => {
        setContantList({newc, id: date.now});
    }
    return (
        <App.Context.proider value={currentState, contantlist, login, logout, addcontant}>
            {children}
        </App.Context.proider>
        );
}
export default AppProvider;