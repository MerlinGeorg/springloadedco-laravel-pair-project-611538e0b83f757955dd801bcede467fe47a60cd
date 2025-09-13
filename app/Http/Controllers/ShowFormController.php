<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Inertia\Inertia;
use Illuminate\Support\Facades\Mail;
use Exception;

class ShowFormController extends Controller
{
    public function __invoke()
    {
        return Inertia::render('ShowForm');
    }

    public function submit(Request $request){
        // dd('heloooo');
        
        $data = $request->validate([
            'subject'=> 'required|string|max:255',
            'message'=> 'required|string'
        ]);

        Log::info('validation successful', $data);

        try{
            Mail::raw("${data['message']}", function ($message){
            $message->from('helloworld@exapple.com', 'Test app');
            $message->to('merlingeo96@gmail.com');
            $message->subject($data['subject']);
        });

        // return response()->json([
        //     'success' => true,
        //     'message' => 'Form submitted successfully. Email sent'
        // ], 200);
        return Inertia::render('ShowForm', [
            'status' => 'Form submitted successfully. Email sent'
        ]);

        } catch(Exception $e) {
            Log::error('Mail sending failed', $e->getMessage());

        //     return response()->json([
        //     'success' => false,
        //     'message' => 'Failed to send mail. Please try again later'
        // ], 500);
        return Inertia::render('ShowForm', [
            'status' => 'Failed to send mail. Please try again later'
        ]);
        }
        
    }
}
