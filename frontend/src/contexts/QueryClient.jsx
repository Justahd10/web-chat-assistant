import {
  QueryClient, 
  QueryClientProvider,
  keepPreviousData
} from "@tanstack/react-query";

const queryClient = new QueryClient({
  'defaultOptions': {
    'queries': {
      'staleTime': 1000 * 60 * 1, // Default
      'gcTime': 1000 * 60 * 5, // Default
      'retry': 2,
      'refetchOnWindowFocus': true,
      'placeholderData': keepPreviousData
    }
  }
})

const QueryProvider = ({ children })=>{
  return (
    <QueryClientProvider client={queryClient}>
      {children}
    </QueryClientProvider>
  )
}

export default QueryProvider