
export async function login(req, res) {
    try {
        const { email, password } = req.body;
        const { data, error } = await supabase.auth.signInWithPassword({ email, password });

        if (error) return res.status(401).json({ error: error.message });
        res.json({ session: data.session, user: data.user });
    } catch (err) {
        console.error('Login error:', err);
        res.status(500).json({ error: 'Internal server error' });
    }
}

esword } = req.body;
const token = req.headers.authorization?.replace("Bearer ", "");
if (!token) return res.status(401).json({ error: "Missing auth token" });

const { error } = await supabase.auth.updateUser({ password }, { headers: { Authorization: `Bearer ${token}` } });
if (error) return res.status(400).json({ error: error.message });

res.json({ message: "Password has been reset successfully" });
    } catch (err) {
    console.error('Reset password error:', err);
    res.status(500).json({ error: 'Internal server error' });
}
}

export async function forgotPassword(req, res) {
    try {
        const { email } = req.body;
        console.log(email);

        const { error } = await supabase.auth.resetPasswordForEmail(email, {
            redirectTo: 'https://inspectrum-frontend.vercel.app/reset-password'
        });

        if (error) return res.status(400).json({ error: error.message });
        res.json({ message: 'Password reset email sent' });
    } catch (err) {
        console.error('Forgot password error:', err);
        res.status(500).json({ error: 'Internal server error' });
    }
}
