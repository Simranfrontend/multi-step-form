import React, { useReducer } from "react";

/*  Initial State */
const initialState = {
  step: 1,
  values: {
    name: "",
    email: "",
    username: "",
    password: ""
  },
  isSubmitted: false
};

/* Reducer Function */
function reducer(state, action) {
  switch (action.type) {
    case "UPDATE_FIELD":
      return {
        ...state,
        values: {
          ...state.values,
          [action.field]: action.value
        }
      };

    case "NEXT_STEP":
      return { ...state, step: state.step + 1 };

    case "PREVIOUS_STEP":
      return { ...state, step: state.step - 1 };

    case "SUBMIT_FORM":
      return { ...state, isSubmitted: true };

    case "RESET_FORM":
      return initialState;

    default:
      return state;
  }
}

/*  Component */
export default function MultiStepForm() {
  const [state, dispatch] = useReducer(reducer, initialState);

  if (state.isSubmitted) {
    return (
      <div>
        <h2>Form Submitted ✅</h2>
        <button onClick={() => dispatch({ type: "RESET_FORM" })}>
          Reset
        </button>
      </div>
    );
  }

  return (
    <div>
      <h2>Step {state.step} of 3</h2>

      {state.step === 1 && (
        <>
          <input
            placeholder="Name"
            value={state.values.name}
            onChange={(e) =>
              dispatch({
                type: "UPDATE_FIELD",
                field: "name",
                value: e.target.value
              })
            }
          />

          <input
            placeholder="Email"
            value={state.values.email}
            onChange={(e) =>
              dispatch({
                type: "UPDATE_FIELD",
                field: "email",
                value: e.target.value
              })
            }
          />

          <button
            disabled={!state.values.name || !state.values.email}
            onClick={() => dispatch({ type: "NEXT_STEP" })}
          >
            Next
          </button>
        </>
      )}

      {state.step === 2 && (
        <>
          <input
            placeholder="Username"
            value={state.values.username}
            onChange={(e) =>
              dispatch({
                type: "UPDATE_FIELD",
                field: "username",
                value: e.target.value
              })
            }
          />

          <input
            type="password"
            placeholder="Password"
            value={state.values.password}
            onChange={(e) =>
              dispatch({
                type: "UPDATE_FIELD",
                field: "password",
                value: e.target.value
              })
            }
          />

          <button onClick={() => dispatch({ type: "PREVIOUS_STEP" })}>
            Back
          </button>

          <button
            disabled={!state.values.username || !state.values.password}
            onClick={() => dispatch({ type: "NEXT_STEP" })}
          >
            Next
          </button>
        </>
      )}

      {state.step === 3 && (
        <>
          <p>Name: {state.values.name}</p>
          <p>Email: {state.values.email}</p>
          <p>Username: {state.values.username}</p>

          <button onClick={() => dispatch({ type: "PREVIOUS_STEP" })}>
            Back
          </button>

          <button onClick={() => dispatch({ type: "SUBMIT_FORM" })}>
            Submit
          </button>
        </>
      )}
    </div>
  );
}
