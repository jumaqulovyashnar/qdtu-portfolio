import { userService } from "@/features/user/user.service";
import type { UserProfile } from "@/features/user/user.type";
import { useQuery } from "@tanstack/react-query";
import { useUserInfo } from "@/store/userStore";

export function useUser() {
	const role = useUserInfo().roles?.[0]?.code ?? "unknown";

	return useQuery({
		queryKey: ["user", role],
		queryFn: async (): Promise<UserProfile> => {
			const response = await userService.getMe();

			return {
				id: response.data.id,
				fullName: response.data.fullName,
				phone: response.data.phone,
				imageUrl: response.data.imageUrl,
				role: response.data.role,
			};
		},
		enabled: role !== "unknown",
		staleTime: Number.POSITIVE_INFINITY,
		gcTime: 30 * 60 * 1000,
		refetchOnMount: false,
		refetchOnWindowFocus: false,
		refetchOnReconnect: false,
	});
}
