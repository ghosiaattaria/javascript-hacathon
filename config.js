import  {createClient} from 'https://esm.sh/@supabase/supabase-js'

const supabaseUrl = 'https://fgnzghtlrthksvjbzhtf.supabase.co'
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImZnbnpnaHRscnRoa3N2amJ6aHRmIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjYyMTM5MzUsImV4cCI6MjA4MTc4OTkzNX0.D0EI7fsjLBzR3Dj0bIOvkIfChg-nNtZbcYL2159dW1U'


const supabase = createClient(supabaseUrl, supabaseKey)


export default supabase