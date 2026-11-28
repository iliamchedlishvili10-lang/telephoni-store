
const SUPABASE_URL = "https://supabase.com/dashboard/project/rzfmabcstzxeeqqiculg/settings/api-keys";
const SUPABASE_KEY = "sb_publishable_xUlo9dK6ac45w8sagSh7sQ_CVzOA0pI";

const supabaseClient = window.supabase.createClient(
  SUPABASE_URL,
  SUPABASE_KEY
);

async function getProducts() {
  const { data, error } = await supabaseClient
    .from("products")
    .select("*")
    .eq("active", true);

  if (error) {
    console.error("შეცდომა:", error.message);
    return [];
  }

  return data;
}

console.log("TELEPONI STORE Supabase მზად არის!");

