import ProfileCard from "../components/ProfileCard";



export default function profilePage(){
    return (
        <div className="p-8">
            <h1 className="text-3xl font-bold mb-4">My Profile</h1>
            <ProfileCard />
        </div>
    )
}