/**
 * This Redux reducer manages the application state for the Action & Adventure
 * series category in Fakeflix. It handles fetching, loading, and error states
 * for this specific movie genre, storing the fetched series data.
 */
import { seriesActionTypes } from './series.types';

// The initial state for the Action & Adventure series slice of the Redux store.
const initialState = {
    loading: false, // Flag to indicate if data is currently being fetched
    error: '',      // Stores any error message if the fetch fails
    data: []        // Array to store the fetched list of Action & Adventure series
}

/**
 * The main reducer function for the Action & Adventure series.
 * It takes the current state and a Redux action, and returns the new state.
 * @param {object} state - The current state, defaulting to initialState.
 * @param {object} action - The dispatched Redux action with a type and payload.
 * @returns {object} The new state based on the action type.
 */
const actionAdventureSeriesReducer = (state = initialState, {type, payload}) => {
    switch (type) {
        // Handles the start of the data fetch.
        case seriesActionTypes.FETCH_ACTIONADVENTURE_SERIES_REQUEST:
            return {
                ...state,
                loading: true // Set loading to true while waiting for data
            }
        
        // Handles a successful data fetch (initial load).
        case seriesActionTypes.FETCH_ACTIONADVENTURE_SERIES_SUCCESS:
            return {
                ...state,
                data: payload,  // Replace data with the new list
                loading: false, // Stop loading
                error: ''       // Clear any previous error
            }
        
        // Handles successfully loading more data (e.g., infinite scroll).
        case seriesActionTypes.LOAD_MORE_ACTIONADVENTURE_SERIES_SUCCESS:
            return {
                ...state,
                data: [...state.data, ...payload], // Append new data to existing data
                loading: false,                    // Stop loading
                error: ''                          // Clear any previous error
            }
        
        // Handles a failed data fetch.
        case seriesActionTypes.FETCH_ACTIONADVENTURE_SERIES_FAILURE:
            return {
                ...state,
                data: [],        // Clear data on failure
                loading: false,  // Stop loading
                error: payload   // Store the error message
            }
        
        // Default case returns the current state if the action type is not matched.
        default:
            return state;
    }
}

export default actionAdventureSeriesReducer;