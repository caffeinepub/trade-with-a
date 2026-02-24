import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useActor } from './useActor';
import type { ContactFormEntry } from '../backend';

export function useGetContactFormEntries() {
    const { actor, isFetching } = useActor();

    return useQuery<ContactFormEntry[]>({
        queryKey: ['contactFormEntries'],
        queryFn: async () => {
            if (!actor) return [];
            return actor.getContactFormEntries();
        },
        enabled: !!actor && !isFetching,
    });
}

export function useSubmitContactForm() {
    const { actor } = useActor();
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: async ({ name, email, message }: { name: string; email: string; message: string }) => {
            if (!actor) throw new Error('Actor not initialized');
            return actor.submitContactForm(name, email, message);
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['contactFormEntries'] });
        },
    });
}
