import { combineReducers } from "redux";
import {
  RootState,
  Service,
  AppAction,
  ADD_SERVICE,
  UPDATE_SERVICE,
  DELETE_SERVICE,
  SET_FORM_FIELD,
  START_EDITING,
  CANCEL_EDITING,
  CLEAR_FORM,
  SET_VALIDATION_ERROR,
  FormState,
} from "../types";

const initialServicesState = {
  items: [] as Service[],
};

const servicesReducer = (state = initialServicesState, action: AppAction) => {
  switch (action.type) {
    case ADD_SERVICE:
      return {
        ...state,

        items: [...state.items, { ...action.payload }],
      };
    case UPDATE_SERVICE:
      return {
        ...state,
        items: state.items.map((item) =>
          item.id === action.payload.id ? { ...item, ...action.payload } : item,
        ),
      };
    case DELETE_SERVICE:
      return {
        ...state,
        items: state.items.filter((item) => item.id !== action.payload.id),
      };
    default:
      return state;
  }
};

const initialFormState: FormState = {
  name: "",
  price: "",
  editingId: null,
  errors: {},
};

const formReducer = (state = initialFormState, action: AppAction) => {
  switch (action.type) {
    case SET_FORM_FIELD:
      return {
        ...state,
        [action.payload.field]: action.payload.value,
        errors: { ...state.errors, [action.payload.field]: undefined },
      };
    case START_EDITING:
      return {
        ...state,
        name: action.payload.service.name,
        price: action.payload.service.price.toString(),
        editingId: action.payload.service.id,
        errors: {},
      };
    case CANCEL_EDITING:
    case CLEAR_FORM:
      return {
        ...initialFormState,
      };
    case SET_VALIDATION_ERROR:
      const newErrors = { ...state.errors };
      if (!action.payload.error) {
        delete newErrors[action.payload.field as "name" | "price"];
      } else {
        newErrors[action.payload.field as "name" | "price"] =
          action.payload.error;
      }

      return {
        ...state,
        errors: newErrors,
      };
    default:
      return state;
  }
};

export const rootReducer = combineReducers({
  services: servicesReducer,
  form: formReducer,
});
