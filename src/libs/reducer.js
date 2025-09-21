export default function reducer(state,action) {
  const {type,payload} = action
  switch (type) {
    case 'add_1':
    return state+1;
    case 'add_2':
    return state+2;
    case 'minus_1':
    return state-1;
    case 'minus_2':
    return state-2;
    case 'add_any':
    return state+payload;
    case 'minus_any':
    return state-payload;
    default: return state;
  }
}
