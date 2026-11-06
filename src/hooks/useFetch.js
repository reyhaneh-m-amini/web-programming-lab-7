import { useEffect, useReducer } from 'react'

const initialState = { loading: true, error: null, data: null }

function reducer(state, action) {
  switch (action.type) {
    case 'FETCH_START':
      return { loading: true, error: null, data: null }
    case 'FETCH_SUCCESS':
      return { loading: false, error: null, data: action.payload }
    case 'FETCH_ERROR':
      return { loading: false, error: action.payload, data: null }
    default:
      return state
  }
}

/**
 * Runs `fetcher(signal)` whenever `deps` change. `fetcher` is usually an inline
 * arrow such as `(signal) => fetchProduct(id, signal)`, so it is deliberately
 * NOT a dependency; only the listed inputs retrigger the request.
 * The request is aborted when the deps change or the component unmounts.
 * Each component that calls this hook gets its own independent state.
 */
export function useFetch(fetcher, deps = []) {
  const [state, dispatch] = useReducer(reducer, initialState)

  useEffect(() => {
    const controller = new AbortController()
    dispatch({ type: 'FETCH_START' })

    fetcher(controller.signal)
      .then((data) => dispatch({ type: 'FETCH_SUCCESS', payload: data }))
      .catch((error) => {
        if (error.name === 'AbortError') return
        dispatch({ type: 'FETCH_ERROR', payload: error })
      })

    return () => controller.abort()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps)

  return state
}
