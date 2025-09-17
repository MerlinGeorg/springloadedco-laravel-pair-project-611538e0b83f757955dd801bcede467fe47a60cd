<?php
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Inertia\Inertia;
use Illuminate\Support\Facades\Mail;
use Exception;
use Illuminate\Support\Facades\Log;

class ShowFormController extends Controller
{
    public function __invoke()
    {
        return Inertia::render('ShowForm');
    }

    public function submit(Request $request)
    {
        $data = $request->validate([
            'subject' => 'required|string|max:255',
            'message' => 'required|string'
        ]);

        Log::info('validation successful', $data);

        try {
            Mail::raw("${data['message']}", function ($message) use ($data) {
                $message->from('helloworld@exapple.com', 'Test app');
                $message->to('merlingeo96@gmail.com');
                $message->subject($data['subject']);
            });

            return Inertia::render('ShowForm', [
                'status' => 'Form submitted successfully. Email sent'
            ]);

        } catch (Exception $e) {
            Log::error('Mail sending failed', $e->getMessage());

            return Inertia::render('ShowForm', [
                'status' => 'Failed to send mail. Please try again later'
            ]);
        }
    }
}
