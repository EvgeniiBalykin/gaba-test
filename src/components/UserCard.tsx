import type { IUser } from "../types/user";

export const UserCard = ({ user }: { user: IUser }) => {
  const {
    image,
    firstName,
    lastName,
    email,
    address: { city, country, address },
  } = user ?? {};
  return (
    <div className="bg-white rounded-lg p-3 border border-gray-200 shadow-md">
      <div className="flex items-center gap-2">
        <img src={image} alt={firstName} className="w-7 h-7 rounded-full" />
        <h6 className="text-lg font-bold">
          {firstName} {lastName}
        </h6>
      </div>
      <p className="text-gray-600">{email}</p>
      <p className="text-gray-600 text-start text-nowrap overflow-hidden text-ellipsis">
        {city}, {country} - {address}
      </p>
    </div>
  );
};
