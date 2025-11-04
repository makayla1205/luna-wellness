'use client'; // This component needs to be a Client Component

import { Button } from '@/components/ui/button';
import { createClient } from '@/utils/supabase/client'
import { redirect } from 'next/navigation';

export default function LogoutButton() {
    const supabase = createClient()
    const handleLogout = async () => {
    const { error } = await supabase.auth.signOut();

    if (error) {
        console.error('Error logging out:', error.message);
    } else {
        // Optionally, redirect the user to a login page or home page after logout
        redirect('/');
    }
    };

    return (
    <Button className='text-md' onClick={handleLogout}>
        Logout
    </Button>
    );
}