import { InternDeatils } from "@/utils/type";

export default function InternDetails({ intern }: { intern: InternDeatils }) {
  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">Intern Profile</h2>

      <div className="flex flex-col md:flex-row gap-8">
        <div className="md:w-1/3">
          <div className="h-48 w-48 rounded-full bg-gray-200 flex items-center justify-center text-gray-600 text-6xl mx-auto">
            {intern.full_name ? intern.full_name.charAt(0).toUpperCase() : "?"}
          </div>
        </div>

        <div className="md:w-2/3">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h3 className="text-sm font-medium text-gray-500">Full Name:</h3>
              <p className="mt-1 text-lg font-medium text-gray-900">
                {intern.full_name || "Not set"}
              </p>
            </div>

            <div>
              <h3 className="text-sm font-medium text-gray-500">Email:</h3>
              <p className="mt-1 text-lg font-medium text-gray-900">
                {intern.email || "Not available"}
              </p>
            </div>

            <div>
              <h3 className="text-sm font-medium text-gray-500">Department:</h3>
              <p className="mt-1 text-lg font-medium text-gray-900">
                {intern.department || "Not assigned"}
              </p>
            </div>

            <div>
              <h3 className="text-sm font-medium text-gray-500">Position:</h3>
              <p className="mt-1 text-lg font-medium text-gray-900">
                {intern.position || "Not provided"}
              </p>
            </div>

            <div>
              <h3 className="text-sm font-medium text-gray-500">Mentor:</h3>
              <p className="mt-1 text-lg font-medium text-gray-900">
                {intern.mentor || "Not provided"}
              </p>
            </div>
            <div>
              <h3 className="text-sm font-medium text-gray-500">Start Date:</h3>
              <p className="mt-1 text-lg font-medium text-gray-900">
                {intern.start_date
                  ? new Date(intern.start_date).toLocaleDateString()
                  : "Not set"}
              </p>
            </div>
          </div>

          {intern.biography && (
            <div className="mt-6">
              <h3 className="text-sm font-medium text-gray-500">Biography:</h3>
              <p className="mt-1 text-gray-900">{intern.biography}</p>
            </div>
          )}

          {intern.skills && (
            <div className="mt-6">
              <h3 className="text-sm font-medium text-gray-500">Skills:</h3>
              <div className="mt-2 flex flex-wrap gap-2">
                {intern.skills.map((skill, index) => (
                  <span
                    key={index}
                    className="inline-flex items-center px-3 py-0.5 rounded-full text-sm font-medium bg-indigo-100 text-indigo-800"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
