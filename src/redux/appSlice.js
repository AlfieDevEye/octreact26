import { createSlice } from '@reduxjs/toolkit'

const SESSION_KEY = "userdesk.session";

const readSession = () => {
    try {
        const saved = localStorage.getItem(SESSION_KEY);
        return saved ? JSON.parse(saved) : null;
    } catch {
        return null;
    }
};

 export const appSlice = createSlice({
    name:"appSlice",
    initialState:{
        firstname:"kolawale",
        lastname:"",
        friends:["kola","umar","doyin","supreme","ope"],
        count:10,
        auth:{ user:readSession() },
        ui:{
            home:{ number:0, friend:"" },
            effectt:{ number:0, name:"pam" },
            pricing:{ activeTab:"Customer Service" }
        },
        forms:{
            contact:{
                values:{
                    email:"@company.us",
                    firstName:"",
                    lastName:"",
                    message:"",
                    country:"Nigeria",
                    marketing:false
                }
            }
        }
    },
    reducers:{
        increaseCount:(state)=>{
            state.count++
        },

        reduceCount:(state)=>{
            state.count--
             state.count--
        },
        increaseCountBy:(state,actions)=>{
            state.count=state.count+actions.payload
        }, 
        addFriends:(state,actions)=>{
            state.friends.push(actions.payload)
        },
        startSession:(state,action)=>{
            state.auth.user=action.payload
        },
        registerUser:(state,action)=>{
            state.auth.user=action.payload
        },
        endSession:(state)=>{
            state.auth.user=null
        },
        setHomeNumber:(state,action)=>{
            state.ui.home.number=action.payload
        },
        setHomeFriend:(state,action)=>{
            state.ui.home.friend=action.payload
        },
        setEffecttNumber:(state,action)=>{
            state.ui.effectt.number=action.payload
        },
        setEffecttName:(state,action)=>{
            state.ui.effectt.name=action.payload
        },
        setActivePricingTab:(state,action)=>{
            state.ui.pricing.activeTab=action.payload
        },
        updateFormField:(state,action)=>{
            const { form, field, value }=action.payload
            state.forms[form].values[field]=value
        }
    }
 })

export default appSlice.reducer
export const {
    increaseCount,
    increaseCountBy,
    addFriends,
    reduceCount,
    startSession,
    registerUser,
    endSession,
    setHomeNumber,
    setHomeFriend,
    setEffecttNumber,
    setEffecttName,
    setActivePricingTab,
    updateFormField
}=appSlice.actions

export const saveSession = (user) => {
    localStorage.setItem(SESSION_KEY, JSON.stringify(user));
};

export const clearSession = () => {
    localStorage.removeItem(SESSION_KEY);
};
