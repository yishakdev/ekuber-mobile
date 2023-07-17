export const initialState = {
  isLoading: false,
  hasAuth: false,
  id: null,
  name: null,
  phone: null,
  avatar: null,
  referral_code: null,
  balance: 0,
  round: 0,
  token: 0,
  bank_name: null,
  account_holder_name: null,
  account_number: null,
};

export const actionTypes = {
  SET_LOADING: "SET_LOADING",
  SET_USER: "SET_USER",
};

const reducer = (state, action) => {
  switch (action.type) {
    case actionTypes.SET_LOADING: {
      return {
        ...state,
        isLoading: action.isLoading,
      };
    }
    case actionTypes.SET_USER:
      return {
        ...state,
        hasAuth: action.hasAuth,
        id: action.id,
        name: action.name,
        phone: action.phone,
        avatar: action.avatar,
        referral_code: action.referral_code,
        balance: action.balance,
        round: action.round,
        token: action.token,
        bank_name: action.bank_name,
        account_holder_name: action.account_holder_name,
        account_number: action.account_number,
      };
    default:
      return state;
  }
};

export default reducer;
