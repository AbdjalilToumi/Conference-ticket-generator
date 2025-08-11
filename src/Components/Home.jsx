import { useActionState, useCallback, useEffect, useMemo, useState } from 'react';
import Form from './Form';


// function for generating ID ticket
function createFiveDigitNumber() {
  return Math.floor(10000 + Math.random() * 90000);
}


const Home = () => {
  let [file, setFile] = useState(null);
  let [fileUrl, setFileUrl] = useState(null);
  let [location, setLocation] = useState({});
  let [userInfo, setUserInfo] = useState({});
  let [userId, setUserId] = useState(null);
  
  // let userName = 'unnamed user';
  // let userEmail = 'unkonwed user email';
  // let userGitHubName = "unkown user github name";
  const [isValid, setIsValid] = useState(false);
  let handleDataForm = useCallback((userInfo) => {
    if(userInfo){
      setIsValid(true);
      setUserId(() => createFiveDigitNumber());
      setFile(userInfo.userFile);
      let user = userInfo.userName;
      let useEmail = userInfo.userEmail;
      let userGit = userInfo.userGit;
      setUserInfo({userName: user, userEmail: useEmail, userGitHubName: userGit});
    }
  });

  // hepler function for get city and country 
  useEffect(() =>{
        if ("geolocation" in navigator) {
    navigator.geolocation.getCurrentPosition(
      (position) => {
      const latitude = position.coords.latitude;
      const longitude = position.coords.longitude;
      // console.log(`Latitude: ${latitude}, Longitude: ${longitude}`);

      // Now, use these coordinates for reverse geocoding
      const nominatimUrl = `https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${latitude}&lon=${longitude}`;

      fetch(nominatimUrl)
        .then(response => response.json())
        .then(data => {
          const address = data.address;
          if (address) {
            const city = address.city || address.town || address.village || address.county;
            const country = address.country;
            setLocation({userCity: city, userCountry: country});
          } else {
            return setLocation({});
          }
        })
        .catch(error => {
          console.error("Error with reverse geocoding:", error);
        });
      },
      (error) => {
        console.error(`Error getting location: ${error.message}`);
      }
    );
    } else {
      console.log("Geolocation is not supported by this browser.");
    }
  }, []);
  
  useEffect(() =>{
    if(file){
      const reader = new FileReader();
      reader.onload = () => {
        setFileUrl(reader.result);
      }
      reader.readAsDataURL(file);
    }
    else{
      setFileUrl(null);
    }
  }, [file])
  
  let getDate = () => {
    // Get the current date
    const date = new Date();
    // Set the options for formatting
    const options = {
    year: 'numeric',
    month: 'short',
    day: 'numeric'
    };

    // Format the date using the options
    const formattedDate = date.toLocaleDateString('en-US', options);

    // The output will be in the format: Jan 31, 2025
    return formattedDate;
  };
  
  
 
  
  return (
    <div className="p-5 flex flex-col items-center ">
        <img src='/images/logo-full.svg' alt="full logo" className='w-[100%] sm:w-[40%] md:w-[30%] lg:w-[20%]' />
          { !isValid ? 
            <>
            <div className='flex flex-col items-center justify-center gap-10 p-2 text-white my-10 sm'>
            <h1
className='mx-5 text-2xl sm:text-7xl md:text-6xl lg:text-7xl w-[100%] md:w-[60%] font-bold text-center sm:text-center'
            >Your Jounery to coding Conf 2025 Starts Heres</h1>
            
            <p 
className='mx-10 text-center text-3xl p-4 text-[var(--text-p-color)] '>
                Secure your spot at next year's biggest coding conference.
            </p>
        </div>
        <Form onFormData={handleDataForm} />
            </>
           : 
<>
<div className='w-full h-full flex flex-col items-center justify-center space-y-10 text-white'>
  <header className='flex flex-col items-center justify-center'>
  <h1 className='text-white font-bold text-4xl md:text-5xl text-center mt-5 w-[50%] '> Congrats, <span className='bg-gradient-to-r from-[var(--title-start-color)] to-[var(--title-end-color)] text-transparent bg-clip-text'>{userInfo.userName}!</span> Your Ticket is Ready</h1>
  <p className='w-full md:w-[50%] text-[var(--Neutral-300)] text-2xl text-center m-5 font-medium'>We've emailed ypur ticket to <span className='text-[var(--Orange-500)] '>{userInfo.userEmail}</span> and will send updates in the run up to the event.</p>
  </header>
  <div className="flex w-[min(100%, 400px)] h-full sm:w-[min(90vw, _400px)] md:w-[400px] lg:w-[27vw] p-10">
      <main className='relative w-fit h-fit'>   
          <img src="/images/pattern-ticket.svg" alt="pattern image ticket" className='w-full h-full'/>
          <section className='overflow-hidden w-[80%] h-[100%] absolute top-0 left-0 p-5 flex flex-col items-center justify-between'>
            <div className='p-2 flex flex-col items-center justify-between gap-2'>
              <img src='/images/logo-full.svg' alt="full logo" />
              <p >{getDate()} / {location? `${location.userCity? location.userCity: "Unkowning City"},${location.userCountry? location.userCountry: "Unkowing Country"}`: `Unkowning Location`} </p> 
            </div>

            <div className='flex justify-start gap-5 w-full '>
              <img src={fileUrl} alt="user Image" width={50} height={50} className='rounded-md border-white/20 border-[1px]' />
              <div >
                  <h1 className='text-4xl font-bold'>{userInfo.userName}</h1>
                  <main className='flex text-xl items-center justify-start gap-1'>
                    <img src="/images/icon-github.svg" alt="githut icon" />
                    <p>{userInfo.userGitHubName}</p>
                  </main>
              </div>
            </div>
          </section>
          <div className='absolute right-0 top-[50%] translate-x-[-50%] translate-y-[-50%] [writing-mode:vertical-rl] text-4xl text-[var(--Neutral-500)]'>
              #{userId}
          </div>
      </main>
  </div>
</div>
</>          
          }
    </div>
  );
};

export default Home;




//         <div className='flex flex-col items-center justify-center gap-10 p-2 text-white my-10 sm'>
//             <h1
// className='mx-5 text-2xl sm:text-7xl md:text-6xl lg:text-7xl w-[100%] md:w-[60%] font-bold text-center sm:text-center'
//             >Your Jounery to coding Conf 2025 Starts Heres</h1>
            
//             <p 
// className='mx-10 text-center text-3xl p-4 text-[var(--text-p-color)] '>
//                 Secure your spot at next year's biggest coding conference.
//             </p>
//         </div>
//         <Form onFormData={handleDataForm} />